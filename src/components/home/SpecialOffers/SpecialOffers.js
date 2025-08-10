import React from "react";
import Heading from "../Products/Heading";
import Product from "../Products/Product";
import {
  spfOne,
  spfTwo,
  spfThree,
  spfFour,
} from "../../../assets/images/index";

const SpecialOffers = () => {
  return (
    <div className="w-full pb-20">
      <Heading heading="Special Offers" />
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 xl:grid-cols-4 gap-10">
        <Product
          _id="1101"
          img={spfOne}
          productName="Lancha"
          price="5500"
          color="Pink and Red"
          badge={true}
          des="Royal look wedding lancha for bride."
        />
        <Product
          _id="1102"
          img={spfTwo}
          productName="Sherwani"
          price="3500"
          color="White"
          badge={true}
          des="Groom Sherwani for Wedding."
        />
        <Product
          _id="1103"
          img={spfThree}
          productName="Coat Suit"
          price="4200"
          color="Blue"
          badge={true}
          des="A complete 5 piece Coat suit for Groom."
        />
        <Product
          _id="1104"
          img={spfFour}
          productName="Dress"
          price="2200"
          color="Light yellow"
          badge={true}
          des="Pakistani style dress."
        />
      </div>
    </div>
  );
};

export default SpecialOffers;
