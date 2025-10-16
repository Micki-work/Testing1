import { MenuItem } from './menu.model';

export const MENU: MenuItem[] = [
    {
        id: 1,
        label: 'MENUITEMS.MENU.TEXT',
        isTitle: true
    },
    {
        id: 2,
        label: 'MENUITEMS.DASHBOARDS.TEXT',
        icon: 'uil-home-alt',
        // badge: {
        //     variant: 'primary',
        //     text: '01', //'MENUITEMS.DASHBOARDS.BADGE',
        // },
        link: '/',
    },
    // {
    //     id: 3,
    //     isLayout: true
    // },
    // {
    //     id: 4,
    //     label: 'MENUITEMS.APPS.TEXT',
    //     isTitle: true
    // },

    {
      id: 3,
      label: 'Master Setup',
      icon: 'uil-cog',
      subItems: [
        {
          id: 4,
          label: 'Labor',
          icon: 'uil-arrow-right',
          parentId: 3,
          subItems: [
            {
              id: 5,
              label: 'Labor Groups',
              icon: 'uil-circle',
              link: '/labor-groups',
              parentId: 4
            },

            {
              id: 6,
              label: 'Sub Group',
              icon: 'uil-circle',
              link: '/laborgroup-master',
              parentId: 4
            },
            {
              id: 7,
              label: 'Location',
              icon: 'uil-circle',
              link: '/location',
              parentId: 4
            },

          ]
        },

        // {
        //   id: 6,
        //   label: 'Visitor',
        //   icon: 'uil-arrow-right',
        //   parentId: 3
        // }
      ]
    },

    {
        id: 8,
        label: 'Register',
         icon: 'uil-user-circle',
        // link: '/labour-register',
        subItems: [
          {
              id: 9,
              label: 'Labor Register',
              icon: 'uil-arrow-right',
              link: '/labour-register',
              parentId: 8
          },
          {
            id: 10,
            label: 'Visitor Register',
            icon: 'uil-arrow-right',
            link: '/visitor-register',
            parentId: 8
        },
      ]
    },
    {
        id: 11,
        label: 'GateIn',
        icon: 'uil-sign-out-alt',
        // link: '/gate-in',
        subItems: [
          {
              id: 12,
              label: 'Labor GateIn',
              link: '/gate-in',
              parentId: 11
          },

          {
            id: 13,
            label: 'Visitor GateIn',
            link: '/visitor-in',
            parentId: 11
        },
      ]
    },

    {
        id: 14,
        label: 'GateOut',
        icon: 'uil-sign-in-alt',
        // link: '/gate-out',
        subItems: [
          {
              id: 15,
              label: 'Labor GateOut',
              link: '/gate-out',
              parentId: 14
          },

          {
            id: 16,
            label: 'Visitor GateOut',
            link: '/visitor-out',
            parentId: 14
        },
      ]
    },
  //   {
  //     id: 17,
  //     label: 'Reports',
  //     icon: 'uil-file-alt',
  //     subItems: [
  //         {
  //             id: 18,
  //             label: 'Report1',
  //             link: '/',
  //             parentId: 17
  //         },
  //         {
  //             id: 19,
  //             label: 'Report2',
  //             link: '/',
  //             parentId: 17
  //         },
  //     ]
  //  },
    // {
    //     id: 20,
    //     label: 'MENUITEMS.UTILITY.TEXT',
    //     isTitle: true
    // },
    // {
    //     id: 21,
    //     label: 'User Management',
    //     icon: 'uil-users-alt',
    //     link: '/authentication/user-list',
    // }
];

