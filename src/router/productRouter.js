import ProductListComponent from "@/components/ProductListComponent.vue";

export const productRouter = [
  {
    path: "/product/list",
    name: "ProductList",
    component: ProductListComponent,
    props: {isMyOrder: false, pageTitle: "전체주문조회"}
  },
];
