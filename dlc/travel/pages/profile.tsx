import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Layout } from '../components/layout';
import { PageLayout } from '../components/page-layout';
import { CDN_URL } from '../constants';

export default function Profile() {
  return (
    <PageLayout>
      <Layout>
        {/* Имя пользователя */}
        <Text style={styles.userName}>Валентина Ивановна</Text>

        {/* Блок сводной информации о поездках */}
        <View style={styles.statsContainer}>
          <Image
            source={{ uri: `${CDN_URL}/assets/Subtract.png` }}
            style={styles.avatar}
          />
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>4</Text>
              <Text style={styles.statLabel}>поездки</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>21</Text>
              <Text style={styles.statLabel}>час в пути</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>0</Text>
              <Text style={styles.statLabel}>ночей в отеле</Text>
            </View>
          </View>
        </View>

        {/* Раздел "Мои поездки" */}
        <Text style={styles.sectionTitle}>Мои поездки</Text>
        <View style={styles.tripsRow}>
          <View style={styles.tripItem}>
            <Image
              source={{ uri: `${CDN_URL}/assets/avia-icon.png` }}
              style={styles.tripIcon}
            />
            <Text style={styles.tripLabel}>Авиа</Text>
          </View>
          <View style={styles.tripItem}>
            <Image
              source={{ uri: `${CDN_URL}/assets/hotel-icon.png` }}
              style={styles.tripIcon}
            />
            <Text style={styles.tripLabel}>Отели</Text>
          </View>
          <View style={styles.tripItem}>
            <Image
              source={{ uri: `${CDN_URL}/assets/tour-icon.png` }}
              style={styles.tripIcon}
            />
            <Text style={styles.tripLabel}>Туры</Text>
          </View>
          <View style={styles.tripItem}>
            <Image
              source={{ uri: `${CDN_URL}/assets/rail-icon.png` }}
              style={styles.tripIcon}
            />
            <Text style={styles.tripLabel}>Ж/д</Text>
          </View>
        </View>

        {/* Раздел "Баланс кэшбэка" */}
        <Text style={styles.sectionTitle}>Баланс кэшбэка</Text>
      </Layout>

      {/* Горизонтальный скролл для карточек кэшбэка */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.cashbackScrollContainer}
      >
        <Layout style={styles.cashbackCardsContainer}>
          {/* Карточка "Рубли" */}
          <View style={styles.cashbackCard}>
            <View style={styles.cashbackContent}>
              <Text style={styles.cashbackType}>Рубли</Text>
              <Text style={styles.cashbackAmount}>3 689 ₽</Text>
            </View>
            <View style={styles.cashbackNotification}>
              <Text style={styles.cashbackNotificationText}>
                Начислим 10 апреля <Text style={styles.boldText}>1 490 ₽</Text>
              </Text>
              <Text style={styles.arrow}>→</Text>
            </View>
          </View>

          {/* Карточка "Мили" */}
          <View style={styles.cashbackCard}>
            <View style={styles.cashbackContent}>
              <Text style={styles.cashbackType}>Мили</Text>
              <Text style={styles.cashbackAmount}>1 456</Text>
            </View>
            <View style={styles.cashbackNotification}>
              <Text style={styles.cashbackNotificationText}>
                Начислим 20 апреля 20 000 Миль
              </Text>
              <Text style={styles.arrow}>→</Text>
            </View>
          </View>
        </Layout>
      </ScrollView>

      <Layout>
        {/* Информационный баннер о кэшбэке */}
        <View style={styles.infoBanner}>
          <Image
            source={{ uri: `${CDN_URL}/assets/face_slightly-smiling.png` }}
            style={styles.emojiIcon}
          />
          <Text style={styles.infoBannerText}>
            Кэшбэк и мили можно потратить на покупки в Тревеле
          </Text>
        </View>
      </Layout>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  userName: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
  },
  statsRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#8B8B8B',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
  tripsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  tripItem: {
    alignItems: 'center',
    flex: 1,
  },
  tripIcon: {
    width: 80,
    height: 80,
    marginBottom: 12,
  },
  tripLabel: {
    fontSize: 13,
    color: '#000',
  },
  cashbackScrollContainer: {
    marginBottom: 24,
  },
  cashbackCardsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  cashbackCard: {
    width: 280,
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    overflow: 'hidden',
  },
  cashbackContent: {
    padding: 16,
  },
  cashbackType: {
    fontSize: 13,
    color: '#8B8B8B',
    marginBottom: 8,
  },
  cashbackAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 16,
  },
  cashbackNotification: {
    backgroundColor: '#E3F0FF',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cashbackNotificationText: {
    fontSize: 13,
    color: '#000',
    flex: 1,
  },
  boldText: {
    fontWeight: '700',
  },
  arrow: {
    fontSize: 16,
    color: '#000',
    marginLeft: 8,
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  emojiIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  infoBannerText: {
    fontSize: 14,
    color: '#000',
    flex: 1,
  },
});
