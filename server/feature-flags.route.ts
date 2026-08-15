import {Request, Response} from 'express';
import {FEATURE_FLAGS} from './db-data';

export function getFeatureFlags(req: Request, res: Response) {
    res.status(200).json(FEATURE_FLAGS);
}

export function saveFeatureFlags(req: Request, res: Response) {
    const updates = req.body as Record<string, unknown>;
    if (!updates || typeof updates !== 'object' || Array.isArray(updates)
        || Object.values(updates).some(value => typeof value !== 'boolean')) {
        res.status(400).json({message: 'The request body must be a map of feature flag names to booleans'});
        return;
    }
    Object.assign(FEATURE_FLAGS, updates);
    res.status(200).json(FEATURE_FLAGS);
}
