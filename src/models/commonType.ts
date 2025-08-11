export interface ExternalUrls {
  spotify: string;
}

export interface image {
  url: string;
  height: number | null;
  width: number | null;
}

export interface Restriction {
  reason?: string;
}

export interface Followers {
  href?: string;
  total: number;
}

export interface ExplicitContent {
  filter_enable?: boolean;
  filter_locked?: boolean;
}

export interface Owner {
  external_urls: ExternalUrls;
  id: string;
  type: string;
  uri: string;
  display_name: string | null;
}
