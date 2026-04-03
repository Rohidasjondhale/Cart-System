const Product = require("../models/product");
const Cart = require("../models/user");

exports.getIndex = (req, res, next) => {
  Product.fetchAll(products => {
    res.render("shop/index", {
      pageTitle: "Shop",
      prods: products
    });
  });
};

exports.getProducts = (req, res, next) => {
  Product.fetchAll(products => {
    res.render("shop/product-list", {
      pageTitle: "Products",
      prods: products
    });
  });
};

exports.getCart = (req, res, next) => {
  Cart.getCart(cart => {
    Product.fetchAll(products => {
      const cartProducts = [];

      for (let product of products) {
        const cartProductData = cart.products.find(
          prod => prod.id === product.id
        );

        if (cartProductData) {
          cartProducts.push({
            productData: product,
            qty: cartProductData.qty
          });
        }
      }

      res.render("shop/cart", {
        pageTitle: "Your Cart",
        products: cartProducts
      });
    });
  });
};

exports.postCart = (req, res, next) => {
  const prodId = req.body.productId;

  Product.findById(prodId, product => {
    if (!product) {
      return res.redirect("/");
    }

    Cart.addProduct(prodId, product.price);
    res.redirect("/cart");
  });
};