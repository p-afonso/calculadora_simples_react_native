import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
} from 'react-native';
import pilots from './pilots';

function Stars({ count }) {
  return (
    <Text style={styles.stars}>
      {'⭐'.repeat(count)}{'☆'.repeat(5 - count)}
    </Text>
  );
}

function PilotCard({ pilot }) {
  return (
    <View style={[styles.card, { backgroundColor: pilot.cardBg }]}>
      {/* Cabeçalho com cor da equipe */}
      <View style={[styles.cardHeader, { backgroundColor: pilot.teamColor }]}>
        <Text style={styles.teamName}>{pilot.team}</Text>
        <Text style={styles.pilotNumber}>#{pilot.number}</Text>
      </View>

      {/* Imagem do piloto */}
      <View style={styles.imageContainer}>
        <Image
          source={pilot.image}
          style={styles.pilotImage}
          resizeMode="contain"
        />
      </View>

      {/* Nome do piloto */}
      <View style={styles.nameContainer}>
        <Text style={styles.pilotName}>{pilot.name}</Text>
        <Stars count={pilot.stars} />
      </View>

      {/* Divisor */}
      <View style={[styles.divider, { backgroundColor: pilot.teamColor }]} />

      {/* Informações */}
      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🌍 País</Text>
          <Text style={styles.infoValue}>
            {pilot.flag} {pilot.country}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>🏎️ Equipe</Text>
          <Text style={[styles.infoValue, { color: pilot.teamColor }]}>
            {pilot.team}
          </Text>
        </View>
      </View>

      {/* Divisor */}
      <View style={[styles.divider, { backgroundColor: pilot.teamColor }]} />

      {/* Descrição */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionLabel}>Sobre o Piloto</Text>
        <Text style={styles.descriptionText}>{pilot.description}</Text>
      </View>

      {/* Rodapé */}
      <View style={[styles.cardFooter, { backgroundColor: pilot.teamColor }]}>
        <Text style={styles.footerText}>SUPER TRUNFO F1</Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      {/* Título da tela */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏁 Super Trunfo F1</Text>
        <Text style={styles.headerSubtitle}>Pilotos da Temporada</Text>
      </View>

      {/* Lista de cartas com scroll */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {pilots.map((pilot) => (
          <PilotCard key={pilot.id} pilot={pilot} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },

  /* Cabeçalho da tela */
  header: {
    paddingTop: 54,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: '#111111',
    borderBottomWidth: 2,
    borderBottomColor: '#E10600',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#AAAAAA',
    marginTop: 2,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  /* Scroll */
  scrollContent: {
    padding: 16,
    gap: 24,
    paddingBottom: 40,
  },

  /* Carta */
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },

  /* Cabeçalho da carta */
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  teamName: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  pilotNumber: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
    opacity: 0.9,
  },

  /* Imagem */
  imageContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    paddingVertical: 16,
  },
  pilotImage: {
    width: 220,
    height: 200,
  },

  /* Nome e estrelas */
  nameContainer: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 4,
  },
  pilotName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  stars: {
    fontSize: 18,
    marginTop: 2,
  },

  /* Divisor */
  divider: {
    height: 2,
    marginHorizontal: 16,
    opacity: 0.5,
  },

  /* Informações */
  infoContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    color: '#888888',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  /* Descrição */
  descriptionContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  descriptionLabel: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  descriptionText: {
    color: '#CCCCCC',
    fontSize: 13,
    lineHeight: 20,
  },

  /* Rodapé da carta */
  cardFooter: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  footerText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
    opacity: 0.8,
  },
});
