import { Pipe, PipeTransform, inject } from '@angular/core';
import {DomSanitizer} from "@angular/platform-browser";

const ALLOWED_EMBED_HOSTS = ['www.youtube.com', 'youtube.com', 'www.youtube-nocookie.com'];

function isAllowedEmbedUrl(url: string): boolean {
  if (typeof url !== 'string') {
    return false;
  }
  try {
    const parsed = new URL(url, document.baseURI);
    return parsed.protocol === 'https:' && ALLOWED_EMBED_HOSTS.includes(parsed.hostname);
  } catch {
    return false;
  }
}

@Pipe({ name: 'safeUrl' })
export class SafeUrlPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer);


  transform(url: string) {
    if (!isAllowedEmbedUrl(url)) {
      return '';
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

}
