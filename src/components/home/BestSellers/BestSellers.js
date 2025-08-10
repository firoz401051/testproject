import React from "react";
import Heading from "../Products/Heading";
import Product from "../Products/Product";
import {
  bestSellerOne,
  bestSellerTwo,
  bestSellerThree,
  bestSellerFour,
} from "../../../assets/images/index";

const BestSellers = () => {
  return (
    <div className="w-full pb-20">
      <Heading heading="Our Bestsellers" />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 xl:grid-cols-4 gap-10">
        <Product
          _id="1011"
          img={bestSellerOne}
          productName="Saree"
          price="3500"
          color="Pink and violet"
          badge={true}
          des="very elegent saree."
        />
        <Product
          _id="1012"
          img={bestSellerTwo}
          productName="Saree"
          price="1800"
          color="Yellow"
          badge={false}
          des="a very nice partywear saree."
        />
        <Product
          _id="1013"
          img={bestSellerThree}
          productName="Saree"
          price="2500"
          color="Mixed"
          badge={true}
          des="Triple color nice saree."
        />
        <Product
          _id="1014"
          img={bestSellerFour}
          productName="Saree"
          price="2200"
          color="Mixed"
          badge={false}
          des="nice color combination Saree."
        />
      </div>
    </div>
  );
};

export default BestSellers;
