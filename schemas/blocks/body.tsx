import { defineField } from 'sanity'

export default defineField({
  name: 'body',
  title: 'Body',
  type: 'string',
  //   of: [
  //     {
  //       lists: [
  //         {title: 'Bullet', value: 'bullet'},
  //         {title: 'Numbered', value: 'number'},
  //       ],
  //       marks: {
  //         decorators: [
  //           {
  //             title: 'Italic',
  //             value: 'em',
  //           },
  //           {
  //             title: 'Strong',
  //             value: 'strong',
  //           },
  //         ],
  //         // annotations: [
  //         //   // product
  //         //   {
  //         //     name: 'annotationProduct',
  //         //     type: 'annotationProduct',
  //         //   },
  //         //   // Email
  //         //   {
  //         //     name: 'annotationLinkEmail',
  //         //     type: 'annotationLinkEmail',
  //         //   },
  //         //   // Internal link
  //         //   {
  //         //     name: 'annotationLinkInternal',
  //         //     type: 'annotationLinkInternal',
  //         //   },
  //         //   // URL
  //         //   {
  //         //     name: 'annotationLinkExternal',
  //         //     type: 'annotationLinkExternal',
  //         //   },
  //         // ],
  //       },
  //       // Paragraphs
  //       type: 'block',
  //     },

  // {
  //   name: 'blockGrid',
  //   type: 'module.grid',
  // }
  //   ],
})
