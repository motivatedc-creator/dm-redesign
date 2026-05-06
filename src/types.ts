export interface Autopsy {
  id: string;
  platform: string;
  title: string;
  engineer: string;
  date: string;
  image: string;
  type: "REPAIR" | "PERFORMANCE" | "PRIOR-SHOP";
}
