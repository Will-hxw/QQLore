import "reflect-metadata";
import type { RAGClient } from "../rpc/aiModelClient";
import type { SystemRuntimeStats, SystemStats } from "../types/system";

import * as fs from "fs/promises";
import * as path from "path";

import { injectable, inject } from "tsyringe";
import ConfigManagerService from "@root/common/services/config/ConfigManagerService";
import Logger from "@root/common/util/Logger";

import { TOKENS } from "../di/tokens";

const LOGGER = Logger.withTag("SystemMonitorService");

@injectable()
export class SystemMonitorService {
    private statsHistory: SystemStats[] = [];
    private readonly COLLECTION_INTERVAL_MS = 1000;
    private readonly MAX_HISTORY_LENGTH = 300; // 5分钟 * 60秒
    private readonly RUNTIME_STATS_CACHE_MS = 60 * 1000;
    private runtimeStatsCache: { value: SystemRuntimeStats; expiresAt: number } | null = null;
    private collectionInterval: NodeJS.Timeout | null = null;
    private LOGGER = Logger.withTag("SystemMonitorService");

    constructor(@inject(TOKENS.RAGClient) private ragClient: RAGClient) {
        this.startCollection();
    }

    public getLatestStats(): SystemStats | null {
        return this.statsHistory.length > 0 ? this.statsHistory[this.statsHistory.length - 1] : null;
    }

    public getStatsHistory(): SystemStats[] {
        return [...this.statsHistory];
    }

    private startCollection() {
        this.collectionInterval = setInterval(async () => {
            try {
                const stats = await this.collectStats();

                this.statsHistory.push(stats);
                if (this.statsHistory.length > this.MAX_HISTORY_LENGTH) {
                    this.statsHistory.shift();
                }
            } catch (error) {
                LOGGER.error(`Failed to collect system stats: ${error}`);
            }
        }, this.COLLECTION_INTERVAL_MS);
        this.LOGGER.info("系统信息收集服务已启动");
    }

    private async collectStats(): Promise<SystemStats> {
        const config = await ConfigManagerService.getCurrentConfig();
        const timestamp = Date.now();

        // 1. 收集存储统计信息
        const storageStats = {
            chatRecordDB: await this.getDirStats(config.commonDatabase.dbBasePath),
            imMessageFtsDB: await this.getDirStats(config.commonDatabase.ftsDatabase.imMessageDBPath),
            aiDialogueDB: await this.getDirStats(config.webUI_Backend.dbBasePath),
            vectorDB: await this.getDirStats(config.ai.embedding.vectorDBPath),
            kvStoreBackend: await this.getDirStats(config.webUI_Backend.kvStoreBasePath),
            kvStorePersistent: await this.getDirStats(
                config.preprocessors.AccumulativeSplitter.persistentKVStorePath
            ),
            logs: await this.getDirStats(config.logger.logDirectory),
            totalSize: 0
        };

        storageStats.totalSize =
            storageStats.chatRecordDB.size +
            storageStats.imMessageFtsDB.size +
            storageStats.aiDialogueDB.size +
            storageStats.vectorDB.size +
            storageStats.kvStoreBackend.size +
            storageStats.kvStorePersistent.size +
            storageStats.logs.size;

        return {
            timestamp,
            storage: storageStats,
            modules: {},
            runtime: await this._getRuntimeStats()
        };
    }

    private async _getRuntimeStats(): Promise<SystemRuntimeStats> {
        const now = Date.now();

        if (this.runtimeStatsCache && this.runtimeStatsCache.expiresAt > now) {
            return this.runtimeStatsCache.value;
        }

        const runtimeStats = await this._fetchRuntimeStats();

        this.runtimeStatsCache = {
            value: runtimeStats,
            expiresAt: now + this.RUNTIME_STATS_CACHE_MS
        };

        return runtimeStats;
    }

    private async _fetchRuntimeStats(): Promise<SystemRuntimeStats> {
        try {
            const embedding = await this.ragClient.runtimeStatus.query();

            return {
                aiModelReachable: true,
                embedding
            };
        } catch (error) {
            return {
                aiModelReachable: false,
                embedding: null,
                error: error instanceof Error ? error.message : String(error)
            };
        }
    }

    private async getDirStats(dirPath: string): Promise<{ count: number; size: number }> {
        try {
            await fs.access(dirPath);
            const stats = await fs.stat(dirPath);

            if (!stats.isDirectory()) {
                // 如果是文件（如某些数据库可能为单文件）
                return { count: 1, size: stats.size };
            }

            const files = await fs.readdir(dirPath);
            let totalSize = 0;
            let fileCount = 0;

            for (const file of files) {
                const filePath = path.join(dirPath, file);

                try {
                    const fileStats = await fs.stat(filePath);

                    if (fileStats.isFile()) {
                        totalSize += fileStats.size;
                        fileCount++;
                    }
                } catch {}
            }

            return { count: fileCount, size: totalSize };
        } catch {
            // 目录或文件不存在
            return { count: 0, size: 0 };
        }
    }
}
