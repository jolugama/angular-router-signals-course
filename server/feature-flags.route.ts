import {Request, Response} from 'express';
import {FEATURE_FLAGS} from './db-data';

export function getFeatureFlags(req: Request, res: Response) {
    res.status(200).json(FEATURE_FLAGS);
}

export function saveFeatureFlags(req: Request, res: Response) {
    const updates = req.body;

    if (!updates || typeof updates !== 'object' || Array.isArray(updates)) {
        res.status(400).json({message: 'Invalid feature flags payload.'});
        return;
    }

    const knownFlags = Object.keys(FEATURE_FLAGS);

    for (const [flag, value] of Object.entries(updates)) {
        if (!knownFlags.includes(flag)) {
            res.status(400).json({message: `Unknown feature flag: ${flag}`});
            return;
        }
        if (typeof value !== 'boolean') {
            res.status(400).json({message: `Feature flag ${flag} must be a boolean.`});
            return;
        }
    }

    for (const [flag, value] of Object.entries(updates)) {
        FEATURE_FLAGS[flag] = value as boolean;
    }

    res.status(200).json(FEATURE_FLAGS);
}
