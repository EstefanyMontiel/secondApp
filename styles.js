    import { StyleSheet, Platform, StatusBar, Button} from 'react-native';

    const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#f9f9f9',
        alignItems: 'center',
        paddingBottom: 30,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    },
    header: {
        width: '100%',
        paddingVertical: 25,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    title: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    image: {
        width: 220,
        height: 320,
        borderRadius: 15,
        marginVertical: 20,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    textcontent: {
        fontSize: 16,
        textAlign: 'justify',
        color: '#444',
        paddingHorizontal: 25,
        lineHeight: 24,
    },
    highlight: {
        fontWeight: 'bold',
        color: '#8e44ad',
    },
        containerApp: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
    },
    titleApp: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#4c1165ff',
        marginBottom: 20,
    },
   customButton: {
  backgroundColor: '#8e44ad',
  paddingVertical: 12,
  paddingHorizontal: 32,
  borderRadius: 25,
  marginTop: 20,
  alignItems: 'center',
},
buttonText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
},
        });
        
    export default styles;
