const fs = require("fs");
const path = require("path");

const p = path.join(
  path.dirname(require.main.filename),
  "data",
  "products.json"
);

module.exports = class Product {
  constructor(title, price, description) {
    this.id = Math.random().toString();
    this.title = title;
    this.price = price;
    this.description = description;
  }

  save() {
    Product.fetchAll(products => {
      products.push(this);
      fs.writeFile(p, JSON.stringify(products), err => {
        if (err) {
          console.log(err);
        }
      });
    });
  }

  static fetchAll(cb) {
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        return cb([]);
      }
      cb(JSON.parse(fileContent));
    });
  }

  static findById(id, cb) {
    this.fetchAll(products => {
      const product = products.find(p => p.id === id);
      cb(product);
    });
  }
};