<template>
    <v-container>
    <v-row>
      <v-col>
        <v-card>
          <v-card-title class="text-center text-h5">상품목록</v-card-title>
          <v-card-text>
            <v-table>
              <thead>
                <tr>
                  <th>제품사진</th>
                  <th>제품명</th>
                  <th>가격</th>
                  <th>재고수량</th>
                  <th>주문수량</th>
                  <th>주문선택</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in productList" :key="product.id">
                  <td>
                    <v-img :src="product.imagePath"></v-img>
                  </td>  
                  <td>{{ product.name }}</td>
                  <td>{{ product.price }}</td>
                  <td>{{ product.stockQuantity }}</td>
                  <td>주문수량</td>
                  <td>체크박스</td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
import axios from 'axios';

export default{
    data(){
        return{
            productList: []
        }
    },
    async created(){
        const response = await axios.get(`${process.env.VUE_APP_API_BASE_URL}/product/list`);
        this.productList = response.data.result.content;
    }
}
</script>