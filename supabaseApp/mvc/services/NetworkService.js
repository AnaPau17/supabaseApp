import NetInfo from "@react-native-community/netinfo";

class NetworkService {
  constructor() {
    this.isConnected = true;
    NetInfo.addEventListener(this.handleChange.bind(this));
  }

  handleChange(state) {
    this.isConnected = state.isConnected;
  }

  getConnectionStatus() {
    return this.isConnected;
  }
}

export default new NetworkService();
