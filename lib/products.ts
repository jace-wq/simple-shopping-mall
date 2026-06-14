export type ProductCategory = "outer" | "top" | "bottom" | "accessory"

export type Product = {
  id: string
  name: string
  price: number
  image: string
  tag: "NEW" | "BEST" | null
  category: ProductCategory
  description: string
}

export const categoryLabels: Record<ProductCategory, string> = {
  outer: "아우터",
  top: "상의",
  bottom: "하의",
  accessory: "액세서리",
}

export const newArrivals: Product[] = [
  {
    id: "1",
    name: "오버사이즈 울 코트",
    price: 389000,
    image: "/images/product-1.png",
    tag: "NEW",
    category: "outer",
    description: "이탈리아 수입 울 블렌드, 여유로운 실루엣",
  },
  {
    id: "2",
    name: "실크 블라우스",
    price: 159000,
    image: "/images/product-2.png",
    tag: "NEW",
    category: "top",
    description: "100% 실크, 은은한 광택의 데일리 블라우스",
  },
  {
    id: "3",
    name: "와이드 테일러드 팬츠",
    price: 189000,
    image: "/images/product-3.png",
    tag: "NEW",
    category: "bottom",
    description: "하이웨이스트, 깔끔한 테일러드 라인",
  },
  {
    id: "4",
    name: "캐멀 캐시미어 니트",
    price: 229000,
    image: "/images/product-4.png",
    tag: "BEST",
    category: "top",
    description: "몽골 캐시미어 100%, 부드러운 터치감",
  },
  {
    id: "5",
    name: "벨티드 트렌치 코트",
    price: 429000,
    image: "/images/product-1.png",
    tag: "NEW",
    category: "outer",
    description: "클래식 더블 브레스티드, 봄 시즌 필수 아이템",
  },
  {
    id: "6",
    name: "린넨 셔츠 드레스",
    price: 219000,
    image: "/images/product-2.png",
    tag: "NEW",
    category: "top",
    description: "프렌치 린넨, 미니멀한 원피스 실루엣",
  },
  {
    id: "7",
    name: "플리츠 미디 스커트",
    price: 169000,
    image: "/images/product-3.png",
    tag: "NEW",
    category: "bottom",
    description: "자연스러운 드레이프, 데일리 착용에 적합",
  },
  {
    id: "8",
    name: "브이넥 캐시미어 가디건",
    price: 199000,
    image: "/images/product-4.png",
    tag: "NEW",
    category: "top",
    description: "얇은 게이지, 레이어링에 최적",
  },
  {
    id: "9",
    name: "더블 브레스티드 블레이저",
    price: 349000,
    image: "/images/product-1.png",
    tag: "NEW",
    category: "outer",
    description: "구조적인 숄더, 오피스룩 완성",
  },
  {
    id: "10",
    name: "오프숄더 실크 탑",
    price: 139000,
    image: "/images/product-2.png",
    tag: "NEW",
    category: "top",
    description: "특별한 날을 위한 섬세한 디테일",
  },
  {
    id: "11",
    name: "하이웨이스트 와이드 진",
    price: 179000,
    image: "/images/product-3.png",
    tag: "NEW",
    category: "bottom",
    description: "인디고 워시, 편안한 핏",
  },
  {
    id: "12",
    name: "골드 체인 네크리스",
    price: 89000,
    image: "/images/product-4.png",
    tag: "NEW",
    category: "accessory",
    description: "14K 골드 도금, 데일리 주얼리",
  },
]

export const featuredNewArrivals = newArrivals.slice(0, 4)

export function formatPrice(price: number) {
  return price.toLocaleString("ko-KR")
}
