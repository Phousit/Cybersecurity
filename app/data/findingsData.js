
const findingsData = [
  {
    status: "Open",
    count: 5,
    cards: [
      {
        id: "FND-1156",
        title: "prod-db.9.1",
        date: "2025-05-17",
        tags: ["JD"],
            
      },
      {
        id: "FND-0943",
        title: "cloud-storage-1.7.8",
        date: "2025-05-09",
        image: true,
        tags: ["LO"],
      },
      {
        id: "FND-0777",
        title: "vpn-node-2.9.3",
        date: "2025-05-08",
        tags: ["JD"],
      },
    ],
  },
  {
    status: "Triaged",
    count: 5,
    color: "text-yellow-400", 
    cards: [
      {
        id: "FND-0846",
        title: "api-gateway.8.4",
        date: "2025-05-22",
        tags: ["SM"],
      },
      {
        id: "FND-0990",
        title: "finance-app.7.6",
        date: "2025-05-09",
        tags: ["NA"],
      },
      {
        id: "FND-1021",
        title: "auth-service.3.5",
        date: "2025-05-02",
        tags: ["SM"],
      },
      {
        id: "FND-0815",
        title: "legacy-server.8.1",
        date: "2025-04-31",
        tags: ["AR"],
      },
      {
        id: "FND-0874",
        title: "internal-portal.1.5",
        date: "2025-06-11",
        tags: ["IS"],
      },
    ],
  },
  {
    status: "In Progress",
    count: 4,
    color: "text-blue-400",
    cards: [
      {
        id: "FND-1045",
        title: "web-app-03-5.6",
        date: "2025-05-21",
        tags: ["JD"],
      },
      {
        id: "FND-0860",
        title: "marketing-site. 7.6",
        date: "2025-05-07",
        tags: ["LL"],
      },
      {
        id: "FND-0977",
        title: "cloud-db . 4.2",
        date: "2025-04-29",
        tags: ["MS"],
      },
    ],
  },
  {
    status: "Resolved",
    count: 1,
    color: "text-green-400",
    cards: [
      {
        id: "FND-1012",
        title: "email-server. 8.8",
        date: "2025-05-16",
        image: true,
        tags: ["MA"],
      },
    ],
  },
  {
    status: "Canceled",
    count: 1,
    color: "text-red-400",
    cards: [
      {
        id: "FND-0783",
        title: "cloud-db. 4.2",
        date: "2025-06-02",
        tags: ["WF"],
      },
    ],
  },
];
export { findingsData };
