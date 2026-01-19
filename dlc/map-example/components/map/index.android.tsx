import { GoogleMaps } from 'expo-maps';

export default function MapRoot() {
    return (
        <GoogleMaps.View cameraPosition={{
            coordinates: {
                latitude: 55.751574,
                longitude: 37.573856
            },
            zoom: 10
        }} style={{ flex: 1 }} markers={[
            {
                coordinates: {
                    latitude: 55.684758,
                    longitude: 37.738521
                },
            }
        ]} />
    );
}

