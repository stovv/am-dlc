import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Layout } from '../components/layout';
import { PageLayout } from '../components/page-layout';
import { CDN_URL } from '../constants';
import { type OrderStatus, groupOrdersByMonth, ordersData } from '../mocks/orders';

export default function Orders() {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>('active');

  const filteredOrders = useMemo(() => {
    const filtered = ordersData.filter((order) => order.status === selectedStatus);
    return groupOrdersByMonth(filtered);
  }, [selectedStatus]);

  return (
    <>
      <PageLayout scroll={false}>
        <Layout>
          <Text style={styles.pageTitle}>Мои заказы</Text>

          <View style={styles.filtersContainer}>
            <TouchableOpacity
              style={[
                styles.filterTab,
                selectedStatus === 'active' && styles.filterTabActive,
              ]}
              onPress={() => setSelectedStatus('active')}
            >
              <Text
                style={[
                  styles.filterTabText,
                  selectedStatus === 'active' && styles.filterTabTextActive,
                ]}
              >
                Активные
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterTab,
                selectedStatus === 'past' && styles.filterTabActive,
              ]}
              onPress={() => setSelectedStatus('past')}
            >
              <Text
                style={[
                  styles.filterTabText,
                  selectedStatus === 'past' && styles.filterTabTextActive,
                ]}
              >
                Прошедшие
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.filterTab,
                selectedStatus === 'cancelled' && styles.filterTabActive,
              ]}
              onPress={() => setSelectedStatus('cancelled')}
            >
              <Text
                style={[
                  styles.filterTabText,
                  selectedStatus === 'cancelled' && styles.filterTabTextActive,
                ]}
              >
                Отмененные
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.cashbackBanner}>
            <Image
              source={{ uri: `${CDN_URL}/assets/face_slightly-smiling.png` }}
              style={styles.cashbackEmoji}
            />
            <Text style={styles.cashbackBannerText}>
              Начислим кэшбэк 10 числа следующего месяца
            </Text>
          </View>
        </Layout>

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            paddingHorizontal: 16,
          }}
        >
          {filteredOrders.length > 0 ? (
            filteredOrders.map((section, sectionIndex) => (
              <View key={sectionIndex} style={styles.orderSection}>
                <Text style={styles.monthTitle}>{section.month}</Text>

                {section.orders.map((order) => (
                  <View key={order.id} style={styles.orderCard}>
                    <Image source={{ uri: order.icon }} style={styles.orderIcon} />

                    <View style={styles.orderInfo}>
                      <Text style={styles.orderTitle}>{order.title}</Text>
                      <Text style={styles.orderDescription}>{order.description}</Text>
                    </View>

                    <View style={styles.orderPricing}>
                      <Text style={styles.orderPrice}>{order.price}</Text>
                      <View style={styles.cashbackRow}>
                        <Text style={styles.orderCashback}>{order.cashback}</Text>
                        {order.cashbackCancelled && (
                          <Text style={styles.cashbackCancelled}>✕</Text>
                        )}
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                {selectedStatus === 'active' && 'Нет активных заказов'}
                {selectedStatus === 'past' && 'Нет прошедших заказов'}
                {selectedStatus === 'cancelled' && 'Нет отмененных заказов'}
              </Text>
            </View>
          )}
        </ScrollView>
      </PageLayout>
    </>
  );
}

const styles = StyleSheet.create({
  pageTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 20,
  },
  filtersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterTabActive: {
    backgroundColor: '#2C2C2C',
  },
  filterTabText: {
    fontSize: 15,
    color: '#8B8B8B',
  },
  filterTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  cashbackBanner: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  cashbackEmoji: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  cashbackBannerText: {
    fontSize: 14,
    color: '#000',
    flex: 1,
  },
  orderSection: {
    marginBottom: 24,
  },
  monthTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 12,
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  orderIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  orderDescription: {
    fontSize: 13,
    color: '#8B8B8B',
  },
  orderPricing: {
    alignItems: 'flex-end',
  },
  orderPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  cashbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderCashback: {
    fontSize: 13,
    color: '#8B8B8B',
  },
  cashbackCancelled: {
    fontSize: 12,
    color: '#FF0000',
    marginLeft: 4,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8B8B8B',
    textAlign: 'center',
  },
});
