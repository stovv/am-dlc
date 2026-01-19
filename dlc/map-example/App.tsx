import MapRoot from './components/map';
import {StyleSheet, TouchableOpacity, View} from "react-native";
import XIcon from "./components/close-icon";
import { HostNavigation } from "@am/native-modules/navigation";

export default function App() {
  return (
      <View style={styles.container}>
          <MapRoot />
          <TouchableOpacity style={styles.closeButton} onPress={HostNavigation.close}>
              <XIcon color="#bebebe" size={32} />
          </TouchableOpacity>
      </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
    },
    closeButton: {
        backgroundColor: "#fff",
        top: 50,
        left: 16,
        position: 'absolute',
        borderRadius: 22,
        padding: 8,
        zIndex: 999,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    }
})

