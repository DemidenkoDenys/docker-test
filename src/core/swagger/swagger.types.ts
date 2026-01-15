export class SwaggerControllerConfig {
  body?: {
    type?: any; //class of dto, entity etc.
  };
  operation?: {
    summary?: string;
  };
  responses?: {
    type?: any; // class of dto, entity etc.
    status?: number;
    isArray?: boolean;
    description?: string;
  }[];
}

export class SwaggerConfig {
  description: string;
  isPublic?: boolean;
  model?: any;
  body?: any;
  responses?: {
    type?: any; // class of dto, entity etc.
    status?: number;
    isArray?: boolean;
    description?: string;
  }[];
}
