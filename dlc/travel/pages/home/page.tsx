import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { AirplaneIcon } from '../../components/icons';
import { ImageBanner } from '../../components/image-banner';
import { Layout } from '../../components/layout';
import { PageLayout } from '../../components/page-layout';
import SearchInput from '../../components/search-input';
import { VerticalesBanner } from '../../components/verticales-banner';
import { CDN_URL } from '../../constants';
import { useNavigation } from '../../hooks/use-navigation';
import { VacationAbroad } from '../../mocks/vacation-abroad';
import { WinterVacation } from '../../mocks/winter-vacation';

export default function Home() {
  const navigation = useNavigation();

  return (
    <PageLayout>
      <Layout>
        <View style={styles.head}>
          <Text style={styles.heading}>Тревел</Text>
          <View style={styles.milesChip}>
            <AirplaneIcon />
            <Text style={styles.milesText}>1200</Text>
          </View>
        </View>
        <SearchInput />
        <View style={styles.twoVerticalesLine}>
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/avia.png` }}
            title="Авиабилеты"
            subtitle="20% кэшбэка"
            variant="two"
            onPress={() =>
              navigation.navigate('Browser', {
                uri: 'https://avia.alfatravel.ru/offers/?is_web_view=true&platformId=alfasite&session_id=03146ce2-3ca8-4ec8-8b31-8371d47794e7&class=C&route%5B0%5D=491-11022026-39&route%5B1%5D=39-13032026-491&travelers=1',
              })
            }
          />
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/hotel.png` }}
            title="Отели"
            subtitle="20% кэшбэка"
            variant="two"
            onPress={() => {
              navigation.navigate('Browser', {
                uri: 'https://hotel.alfatravel.ru/offers/?is_web_view=true&platformId=alfasite&session_id=628e4688-f34e-427a-864e-cfd9a7764ef2&check_in=2026-02-09&check_out=2026-03-11&search_id=993f0cec-d09d-4c25-9320-362424c0a4c7&room%255B0%255D=1.&geo_id=2657260&geo_name=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0&geo_type=locality',
              });
            }}
          />
        </View>
      </Layout>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Layout style={styles.fourVerticalesLine}>
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/rail.png` }}
            title="Ж/Д"
            subtitle="5%"
            variant="four"
          />
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/tour.png` }}
            title="Туры"
            subtitle="5%"
            variant="four"
          />
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/hotel.png` }}
            title="Автобус"
            subtitle="5%"
            variant="four"
          />
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/bed.png` }}
            title="Суточно"
            subtitle="5%"
            variant="four"
          />
          <VerticalesBanner
            icon={{ uri: `${CDN_URL}/assets/space.png` }}
            title="Шатл"
            subtitle="5%"
            variant="four"
          />
        </Layout>
      </ScrollView>

      <Layout>
        <Text style={styles.sectionHeading}>Зимние каникулы в России</Text>
      </Layout>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Layout style={styles.fourVerticalesLine}>
          {WinterVacation.map(({ country, city, chips, image }) => (
            <ImageBanner chips={chips} image={{ uri: image }} key={`${city}-${country}`}>
              <Text
                style={{ color: '#fff', fontSize: 13, fontWeight: 400, marginBottom: 4 }}
              >
                {country}
              </Text>
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>{city}</Text>
            </ImageBanner>
          ))}
        </Layout>
      </ScrollView>

      <Layout>
        <Text style={styles.sectionHeading}>Жаркие каникулы заграницей</Text>
      </Layout>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Layout style={styles.fourVerticalesLine}>
          {VacationAbroad.map(({ country, city, chips, image }) => (
            <ImageBanner chips={chips} image={{ uri: image }} key={`${city}-${country}`}>
              <Text
                style={{ color: '#fff', fontSize: 13, fontWeight: 400, marginBottom: 4 }}
              >
                {country}
              </Text>
              <Text style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>{city}</Text>
            </ImageBanner>
          ))}
        </Layout>
      </ScrollView>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  container: {},
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  heading: {
    fontSize: 32,
    fontWeight: 700,
    justifyContent: 'space-between',
  },
  milesChip: {
    backgroundColor: '#EF3124',
    paddingHorizontal: 6,
    paddingVertical: 8,
    flexDirection: 'row',
    gap: 2,
    alignItems: 'center',
    borderRadius: 240,
  },
  milesText: {
    fontSize: 13,
    fontWeight: 800,
    color: '#fff',
  },
  twoVerticalesLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginTop: 24,
  },
  fourVerticalesLine: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 10,
    marginBottom: 32,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: 500,
    marginBottom: 20,
  },
});
