import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { theme } from '@/constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';

interface ButtonProps extends TouchableOpacityProps {
  variant?: ButtonVariant;
  title: string;
}

export default function Button({ variant = 'primary', title, style, ...props }: ButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], style]}
      {...props}
    >
      <Text style={[styles.buttonText, styles[`${variant}Text`]]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    ...theme.components.button.primary,
  },
  primary: {
    ...theme.components.button.primary,
  },
  secondary: {
    ...theme.components.button.secondary,
  },
  outline: {
    ...theme.components.button.outline,
  },
  text: {
    ...theme.components.button.text,
  },
  buttonText: {
    ...theme.components.buttonText.primary,
  },
  primaryText: {
    ...theme.components.buttonText.primary,
  },
  secondaryText: {
    ...theme.components.buttonText.secondary,
  },
  outlineText: {
    ...theme.components.buttonText.outline,
  },
  textText: {
    ...theme.components.buttonText.text,
  },
});

