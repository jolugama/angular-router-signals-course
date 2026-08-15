import {HttpClient} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';

export type PayloadResponse<T> = {
    payload: T[];
}

export function extractPayload<T>(res: unknown): T[] {
    return (res as PayloadResponse<T>).payload;
}

export async function putAndReload(
    http: HttpClient,
    url: string,
    body: unknown,
    resource: {reload(): boolean}
) {
    await firstValueFrom(http.put(url, body));
    resource.reload();
}
