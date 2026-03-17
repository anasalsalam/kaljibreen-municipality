// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 */
const MAPPING = {
  // Navigation
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "chevron.left": "chevron-left",
  "arrow.left": "arrow-back",
  // Municipality specific
  "exclamationmark.circle.fill": "report-problem",
  "magnifyingglass": "search",
  "doc.text.fill": "description",
  "person.2.fill": "people",
  "building.2.fill": "business",
  "envelope.fill": "mail",
  "chart.bar.fill": "bar-chart",
  "gear": "settings",
  "plus": "add",
  "checkmark.circle.fill": "check-circle",
  "xmark.circle.fill": "cancel",
  "clock.fill": "schedule",
  "location.fill": "location-on",
  "phone.fill": "phone",
  "envelope": "email",
  "person.fill": "person",
  "wrench.fill": "build",
  "hammer.fill": "construction",
  "leaf.fill": "park",
  "lightbulb.fill": "lightbulb",
  "trash.fill": "delete-outline",
  "drop.fill": "water-drop",
  "bolt.fill": "bolt",
  "road.lanes": "add-road",
  "list.bullet": "list",
  "bell.fill": "notifications",
  "arrow.clockwise": "refresh",
  "square.and.arrow.up": "share",
  "doc.fill": "article",
  "folder.fill": "folder",
  "calendar": "calendar-today",
  "dollarsign.circle.fill": "attach-money",
  "chart.pie.fill": "pie-chart",
  "eye.fill": "visibility",
  "pencil": "edit",
  "trash": "delete",
  "info.circle.fill": "info",
  "star.fill": "star",
  "flag.fill": "flag",
  "tag.fill": "label",
  "ellipsis": "more-horiz",
  "ellipsis.circle": "more-vert",
  "xmark": "close",
  "checkmark": "check",
  "arrow.right": "arrow-forward",
  "arrow.up": "arrow-upward",
  "arrow.down": "arrow-downward",
  "filter": "filter-list",
  "square.grid.2x2.fill": "grid-view",
  "map.fill": "map",
  "photo.fill": "photo",
  "camera.fill": "camera-alt",
  "lock.fill": "lock",
  "lock.open.fill": "lock-open",
  "hand.thumbsup.fill": "thumb-up",
  "hand.thumbsdown.fill": "thumb-down",
  "minus": "remove",
  "plus.circle.fill": "add-circle",
  "minus.circle.fill": "remove-circle",
  "arrow.triangle.2.circlepath": "sync",
  "printer.fill": "print",
  "doc.on.doc.fill": "file-copy",
  "paperclip": "attach-file",
  "mic.fill": "mic",
  "speaker.wave.2.fill": "volume-up",
  "wifi": "wifi",
  "moon.fill": "dark-mode",
  "sun.max.fill": "light-mode",
} as const;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName | string;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const iconName = (MAPPING as Record<string, ComponentProps<typeof MaterialIcons>["name"]>)[name] ?? "help";
  return <MaterialIcons color={color} size={size} name={iconName} style={style} />;
}
