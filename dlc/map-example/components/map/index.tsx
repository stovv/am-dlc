import { YMaps, Map, Placemark } from '@pbe/react-yandex-maps';

export default function MapRoot() {
    const defaultState = {
        center: [55.751574, 37.573856],
        zoom: 12,
    };

    return (
        <YMaps>
            <Map width="100%" height="100%" defaultState={defaultState}>
                <Placemark geometry={[55.684758, 37.738521]} />
            </Map>
        </YMaps>
    );
}

