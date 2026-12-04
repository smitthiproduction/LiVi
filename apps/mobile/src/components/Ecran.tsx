import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/ThemeProvider';

/** Cadre d'écran : marges selon la classe de taille, grand titre, contenu défilant ; 32 pt entre les sections (direction aérée, décision 0010). */
export function Ecran({ titre, description, children }: { titre: string; description?: string; children?: ReactNode }) {
  const { c, disposition, espacements } = useTheme();
  const entreSections = parseFloat(espacements['space-8']);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView contentContainerStyle={{ paddingHorizontal: disposition.margeLaterale, paddingBottom: 120, gap: 16 }}>
        <Text accessibilityRole="header" style={{ color: c.ink, fontSize: 34, lineHeight: 40, fontWeight: '800', marginTop: 16 }}>{titre}</Text>
        {description ? <Text style={{ color: c['ink-secondary'], fontSize: 15, lineHeight: 20 }}>{description}</Text> : null}
        <View style={{ gap: entreSections }}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
