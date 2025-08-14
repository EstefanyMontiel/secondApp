    import React from 'react';
    import { Text, ScrollView } from 'react-native';
    import { LinearGradient } from 'expo-linear-gradient';
    import * as Animatable from 'react-native-animatable';
    import styles from './styles';

    export default function BiographyScreen() {
    return (
        <ScrollView contentContainerStyle={styles.container}>
        <LinearGradient colors={['#793e91f5', '#bc7dd7d7']} style={styles.header}>
            <Animatable.Text animation="fadeInDown" style={styles.title}>
            Fanny
            </Animatable.Text>
        </LinearGradient>

        <Animatable.Image
            animation="zoomIn"
            duration={1500}
            source={require('./assets/arlin.jpg')}
            style={styles.image}
        />

        <Animatable.View animation="fadeInUp" delay={300}>
            <Text style={styles.textcontent}>
            Mi nombre es <Text style={styles.highlight}>Arlin Estefany Montiel Ruiz</Text>, soy originaria de 
            Irapuato, Guanajuato, y actualmente estudio la carrera de 
            Ingeniería en Software en la Universidad Autónoma de Querétaro (UAQ).{'\n\n'}
            Durante los fines de semana regreso a mi ciudad para 
            trabajar en un negocio familiar. En mis tardes libres disfruto 
            pasar tiempo con mi novio, especialmente cuando salimos a cenar.{'\n\n'}
            Mi pasatiempo favorito es hacer ejercicio; me apasiona ir al gimnasio y mantenerme activa. 


            </Text>
        </Animatable.View>
        </ScrollView>
    );
    }
