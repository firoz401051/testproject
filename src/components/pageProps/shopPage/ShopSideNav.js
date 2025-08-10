import React from "react";
import Material from "./shopBy/Material";
import Category from "./shopBy/Category";
import Color from "./shopBy/Color";
import Price from "./shopBy/Price";

const ShopSideNav = () => {
  return (
    <div className="w-full flex flex-col gap-6">
      <Category icons={false} />
      <Color />
      <Material />
      <Price />
    </div>
  );
};

export default ShopSideNav;
