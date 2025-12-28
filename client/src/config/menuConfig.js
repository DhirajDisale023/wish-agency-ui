const menuConfig = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Services",
    children: [
      {
        label: "Web Design & Marketing",
        path: "/services/web-design-marketing",
      },
      {
        label: "Paid Advertising & Marketing",
        path: "/services/paid-advertising",
      },
      {
        label: "SEO Marketing",
        path: "/services/seo",
      },
      {
        label: "SMM Advertising",
        path: "/services/smm",
      },
      {
        label: "Local SEO Services",
        path: "/services/local-seo",
      },
    ],
  },
  {
    label: "Case Studies",
    children: [
      {
        label: "Our Clients",
        path: "/case-studies/clients",
      },
      {
        label: "Success Stories",
        path: "/case-studies/success-stories",
      },
    ],
  },
  {
    label: "About Us",
    path: "/about",
  },
  {
    label: "Contact",
    path: "/contact",
  },
  {
    label: "Blog",
    path: "/blog",
  },
];

export default menuConfig;
