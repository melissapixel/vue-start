<script setup>
  import { useOrdersStore } from '../stores/useOrdersStore';
  const ordersStore = useOrdersStore()

  import BaseBadge from './ui/BaseBadge.vue';
</script>

<template>
  <div class="ordersBlock">
    <header>
      <h3>📋 Последние заказы </h3>
      <BaseBadge :label="ordersStore.newOrdersCount" bgColor="#FFFFBA"/>
    </header>
    <table>
      <thead>
        <tr>
          <th>id</th>
          <th>customer</th>
          <th>amount</th>
          <th>status</th>
          <th>createdAt</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in ordersStore.orders" :key="order.id">
          <td>{{ order.id }}</td>
          <td>{{ order.customer }}</td>
          <td>{{ order.amount }}</td>
          <td>{{ order.status }}</td>
          <td>{{ order.createdAt }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
  .ordersBlock {
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
      table {
      border-collapse: collapse; /* Merges double borders into single lines */
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 0.95rem;
      text-align: left;
      color: #1f2937;

      display: flex;
      flex-direction: column;
      /* flex: 1; */
      }

      th,
      td {
      padding: 0.75rem 1rem; /* Adds breathing room inside cells */
      border-bottom: 1px solid #e5e7eb;
      vertical-align: top;
      }

      thead th {
      background-color: #f9fafb;
      font-weight: 600;
      color: #111827;
      border-bottom: 2px solid #d1d5db;
      }

      /* Subtle hover highlight for rows */
      tbody tr:hover {
      background-color: #f3f4f6;
      }

      /* Optional: Zebra striping for dense data */
      tbody tr:nth-child(even) {
      background-color: #fafafa;
      }
  }

</style>