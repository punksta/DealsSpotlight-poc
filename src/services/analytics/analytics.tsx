import {EventName} from "./events.ts";

export type IAnalyticsConsumer = {
    logEvent: (eventName: EventName, params?: Record<string, unknown>) => void
    logNavigation: (routeName: string, params?: Record<string, unknown>) => void
}

export enum AnalyticsServices {
    LOCAL = 'LOCAL',
    FIREBASE = 'FIREBASE',
    SENTRY = 'SENTRY',
}

const createConsumer = (service: AnalyticsServices): IAnalyticsConsumer => {
    switch (service) {
        case AnalyticsServices.LOCAL:
            const { localHostAnalytics } = require('./consumers/localHostAnalytics.ts')
            return localHostAnalytics()
        case AnalyticsServices.FIREBASE:
            const { firebaseConsumer } = require('./consumers/firebaseAnalytics.ts')
            return firebaseConsumer()
        case AnalyticsServices.SENTRY:
            // todo: implement sentry
            throw new Error('SENTRY analytics service is not implemented yet')
        default:
            throw new Error(`Unsupported analytics service: ${service}`)
    }
}

export const createAnalyticsService = (analyticsServices: AnalyticsServices[]): IAnalyticsConsumer => {
    const consumers = analyticsServices.map(createConsumer)

    return {
        logEvent: (eventName: EventName, params?: Record<string, unknown>) => {
            consumers.forEach(consumer => consumer.logEvent(eventName, params))
        },
        logNavigation: (routeName: string, params?: Record<string, unknown>) => {
            consumers.forEach(consumer => consumer.logNavigation(routeName, params))
        }
    }
}

export const noAnalyticsConsumer: IAnalyticsConsumer = createAnalyticsService([]);

