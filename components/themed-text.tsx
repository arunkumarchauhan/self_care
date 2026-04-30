import { StyleSheet, Text, type TextProps } from 'react-native';

import { Colors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';
import { DefaultTheme } from '@react-navigation/native';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <Text
      style={[
        { color },
        type === 'default' ? globalTextStyles.default : undefined,
        type === 'title' ? globalTextStyles.title : undefined,
        type === 'defaultSemiBold' ? globalTextStyles.defaultSemiBold : undefined,
        type === 'subtitle' ? globalTextStyles.subtitle : undefined,
        type === 'link' ? globalTextStyles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

export const globalTextStyles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Roboto',
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
    fontFamily: 'Roboto',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 32,
    fontFamily: 'Roboto',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 38,
    fontFamily: 'Roboto',
  },
  pageSubTitle: {
          ...DefaultTheme.fonts.medium,
          fontSize: 16,
          letterSpacing: 0,
          color: Colors.light.grayScale2,
  
      },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Roboto',
  },
  beforeLink: {
    fontSize: 14,
    fontFamily: 'Inter',
    fontWeight: '400',
    color: Colors.light.grayScale2,
  },
  link: {
    fontSize: 14,
    color: Colors.light.accentPrimary,
    fontWeight: '500',
    fontFamily: 'Inter',
    textDecorationLine: 'underline',
  },
  textInput: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    fontFamily: 'Inter-Medium',
    color: Colors.light.black,
  },
  inputBoxStyle: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 18,
    borderRadius: 10,
    height: 48,
    alignItems: 'center',
    backgroundColor: Colors.light.grayScale5,
  },
  inputBoxStyle2: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 18,
    borderRadius: 10,
    height: 48,
    alignItems: 'center',
    backgroundColor: 'white',
  },
  textInputErrorStyle: {
    color: Colors.light.accentPrimary4,
    fontSize: 12,
    marginTop: 4,
    fontFamily: 'Inter',
    fontWeight: '500'
  }
});
