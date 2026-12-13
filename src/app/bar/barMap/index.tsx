import MapView from 'react-native-maps';
import { Marker } from 'react-native-maps';
import { StyleSheet } from 'react-native';

type BarMapProps = {
  latitude: number,
  longitude: number,
  name: string,
}

const BarMap = ({ latitude, longitude, name }: BarMapProps) => {
  return (
    <MapView
      style={styles.map}
      initialRegion={{
        latitude: latitude,
        longitude: longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker
        coordinate={{ latitude, longitude }}
        title={name}
      />
    </MapView>
  )
}

export default BarMap

const styles = StyleSheet.create({
  map: {
    width: "100%",
    height: "100%"
  }
})