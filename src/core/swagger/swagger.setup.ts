import {
  SwaggerModule,
  DocumentBuilder,
  SwaggerCustomOptions,
} from '@nestjs/swagger';

const css = require('css');
const read = require('read-css');

export const swaggerSetup = async (app) => {
  // const swaggerCss = read(__dirname.replace('\\src', '') + '/swagger.css');
  // const customCss = css.stringify(swaggerCss);

  app.setGlobalPrefix('api/v1');

  const swaggerConfig = new DocumentBuilder()
    .setTitle('English Api')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const swaggerOptions: SwaggerCustomOptions = {
    // customCss,
    swaggerOptions: {
      // tagsSorter: 'alpha',
      // docExpansion: 'none', // to collapse all groups
      // operationsSorter: 'alpha',
    },
  };
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('', app, swaggerDocument, swaggerOptions);
};
