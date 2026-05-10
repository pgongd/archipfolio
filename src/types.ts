export interface LiveProject {
  id: string;
  title: string;
  tags: string[];
  description: string;
  contribution: string;
  link: string;
}

export interface MobileArchive {
  id: string;
  imageUrl: string;
  title: string;
  tags: string[];
  description: string;
  period: string;
  contribution: string;
}

export interface TabletWork {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
}
