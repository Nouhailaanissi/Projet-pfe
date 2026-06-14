export const tsrStartManifest = () => ({
  routes: {
    __root__: {
      preloads: ["/@id/virtual:tanstack-start-client-entry"],
      scripts: [
        {
          attrs: {
            type: 'module',
            async: true,
            src: '/@id/virtual:tanstack-start-client-entry',
          },
        },
      ],
    },
  },
});
