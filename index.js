const _ = require("lodash");

const packages = [
  { name: "lodash", category: "utility" },
  { name: "express", category: "framework" },
  { name: "axios", category: "http" },
];

const groupedPackages = _.groupBy(packages, "category");

console.log("SupplyGuard Vulnerability Demo");
console.log(JSON.stringify(groupedPackages, null, 2));
