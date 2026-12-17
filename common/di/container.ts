/**
 * 共享的 DI 容器初始化工具
 * 提供通用的注册函数，各 app 在启动时调用
 */
import "reflect-metadata";
import { container } from "tsyringe";

import ConfigManagerService from "../services/config/ConfigManagerService";
import { EmailService } from "../services/email/EmailService";
import { CommonDBService } from "../services/database/infra/CommonDBService";
import { AgcDbAccessService } from "../services/database/AgcDbAccessService";
import { ImDbAccessService } from "../services/database/ImDbAccessService";
import { ImDbFtsService } from "../services/database/fts/ImDbFtsService";
import { InterestScoreDbAccessService } from "../services/database/InterestScoreDbAccessService";
import { ReportDbAccessService } from "../services/database/ReportDbAccessService";
import { AgentDbAccessService } from "../services/database/AgentDbAccessService";

import { COMMON_TOKENS } from "./tokens";

/**
 * 初始化并注册 ConfigManagerService 到 DI 容器
 * 必须在应用启动时最先调用
 */
export function registerConfigManagerService(): void {
    container.registerInstance(COMMON_TOKENS.ConfigManagerService, ConfigManagerService);
}

/**
 * 注册 CommonDBService 到 DI 容器
 * 每次 resolve 返回新实例（非单例）
 */
export function registerCommonDBService(): void {
    container.register(COMMON_TOKENS.CommonDBService, { useClass: CommonDBService });
}

/**
 * 初始化并注册 EmailService 到 DI 容器
 * 在需要发送邮件的应用启动时调用
 */
export function registerEmailService(): void {
    container.registerSingleton(COMMON_TOKENS.EmailService, EmailService);
}

/**
 * 注册 AgcDbAccessService 实例到 DI 容器
 * @param instance 已初始化的 AgcDbAccessService 实例
 */
export function registerAgcDbAccessService(instance: AgcDbAccessService): void {
    container.registerInstance(COMMON_TOKENS.AgcDbAccessService, instance);
}

/**
 * 从 DI 容器获取 AgcDbAccessService 实例
 * @returns AgcDbAccessService 实例
 */
export function getAgcDbAccessService(): AgcDbAccessService {
    return container.resolve<AgcDbAccessService>(COMMON_TOKENS.AgcDbAccessService);
}

/**
 * 注册 ImDbAccessService 实例到 DI 容器
 * @param instance 已初始化的 ImDbAccessService 实例
 */
export function registerImDbAccessService(instance: ImDbAccessService): void {
    container.registerInstance(COMMON_TOKENS.ImDbAccessService, instance);
}

/**
 * 注册 ImDbFtsService 实例到 DI 容器
 * @param instance 已初始化的 ImDbFtsService 实例
 */
export function registerImDbFtsService(instance: ImDbFtsService): void {
    container.registerInstance(COMMON_TOKENS.ImDbFtsService, instance);
}

/**
 * 从 DI 容器获取 ImDbAccessService 实例
 * @returns ImDbAccessService 实例
 */
export function getImDbAccessService(): ImDbAccessService {
    return container.resolve<ImDbAccessService>(COMMON_TOKENS.ImDbAccessService);
}

function registerInterestScoreDbAccessService(instance: InterestScoreDbAccessService): void {
    container.registerInstance(COMMON_TOKENS.InterestScoreDbAccessService, instance);
}

function registerReportDbAccessService(instance: ReportDbAccessService): void {
    container.registerInstance(COMMON_TOKENS.ReportDbAccessService, instance);
}

function registerAgentDbAccessService(instance: AgentDbAccessService): void {
    container.registerInstance(COMMON_TOKENS.AgentDbAccessService, instance);
}

/**
 * 批量注册所有数据库服务到 DI 容器
 * @param services 包含所有已初始化数据库服务的对象
 */
export function registerDbAccessServices(services: {
    agcDbAccessService: AgcDbAccessService;
    imDbAccessService: ImDbAccessService;
    interestScoreDbAccessService: InterestScoreDbAccessService;
    reportDbAccessService: ReportDbAccessService;
    agentDbAccessService?: AgentDbAccessService;
}): void {
    registerAgcDbAccessService(services.agcDbAccessService);
    registerImDbAccessService(services.imDbAccessService);
    registerInterestScoreDbAccessService(services.interestScoreDbAccessService);
    registerReportDbAccessService(services.reportDbAccessService);
    if (services.agentDbAccessService) {
        registerAgentDbAccessService(services.agentDbAccessService);
    }
}
