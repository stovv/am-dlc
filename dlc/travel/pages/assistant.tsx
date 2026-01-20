import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Layout } from '../components/layout';
import { PageLayout } from '../components/page-layout';

export default function Assistant() {
  return (
    <PageLayout>
      <Layout>
        <Text style={styles.text}>Страница в разработке</Text>
      </Layout>
    </PageLayout>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 20,
  },
});
