import type { Article, Category, Product } from '../types/catalog';
import { assetUrl } from '../utils/assetUrl';

export const mockCategories: Category[] = [
  {
    id: 1,
    name: 'มะม่วงกวนสูตรดั้งเดิม',
    slug: 'traditional',
  },
  {
    id: 2,
    name: 'มะม่วงกวนทรงดอกไม้/คำพอดี',
    slug: 'flower-bites',
  },
  {
    id: 3,
    name: 'ชุดของฝากส้มลิ้ม',
    slug: 'gift-sets',
  },
];

export const mockProducts: Product[] = [
  {
    id: 101,
    slug: 'somlim-classic-roll-200g',
    title: 'ส้มลิ้มสูตรดั้งเดิม แบบม้วน',
    shortDescription: 'เนื้อมะม่วงน้ำดอกไม้และแก้วขมิ้นสุก 100% หนึบหนับ หอมละมุน ไม่ผสมแป้ง',
    description: `
      <p>มะม่วงกวนส้มลิ้มสูตรดั้งเดิม ผลิตจากเนื้อมะม่วงสุกคัดเกรดจากสวนธรรมชาติ นำมากวนด้วยไฟอ่อนอย่างพิถีพิถันจนได้เนื้อสัมผัสเหนียวนุ่มกำลังดี</p>
      <p><strong>จุดเด่น:</strong> ไม่ผสมแป้ง ไม่ใส่สีสังเคราะห์ และไม่ใส่วัตถุกันเสีย หวานอมเปรี้ยวกำลังดีจากธรรมชาติ 100% บรรจุในกระปุกมินิมอลซีลสุญญากาศ เก็บความหอมสดใหม่ได้นาน</p>
    `,
    price: 129,
    originalPrice: 159,
    imageUrl: assetUrl('images/product-classic-roll.png'),
    categorySlug: 'traditional',
    categoryName: 'มะม่วงกวนสูตรดั้งเดิม',
    tiktokUrl: 'https://www.tiktok.com/@somlim.official',
    isFeatured: true,
    format: 'แบบม้วน',
    weight: '200 กรัม',
    inStock: true,
  },
  {
    id: 102,
    slug: 'somlim-flower-bite-150g',
    title: 'ส้มลิ้มทรงดอกไม้ พอดีคำ',
    shortDescription: 'มะม่วงกวนขึ้นรูปทรงดอกไม้ ทานง่าย ไม่เลอะมือ เหมาะสำหรับทานเล่นคู่ชา',
    description: `
      <p>ดีไซน์เอกลักษณ์ของแบรนด์ส้มลิ้ม ที่นำมะม่วงกวนเนื้อเนียนละเอียดมาขึ้นรูปเป็นดอกไม้ขนาดพอดีคำ เนื้อนุ่มละลายในปาก</p>
      <p><strong>เหมาะสำหรับ:</strong> ทานเป็นของว่างระหว่างวัน ทานคู่กับชาร้อน หรือจัดเสิร์ฟรับแขก บรรจุในถุงซิปล็อกพกพาสะดวก</p>
    `,
    price: 149,
    originalPrice: null,
    imageUrl: assetUrl('images/product-flower-bite.png'),
    categorySlug: 'flower-bites',
    categoryName: 'มะม่วงกวนทรงดอกไม้/คำพอดี',
    tiktokUrl: 'https://www.tiktok.com/@somlim.official',
    isFeatured: true,
    format: 'พอดีคำ',
    weight: '150 กรัม',
    inStock: true,
  },
  {
    id: 103,
    slug: 'somlim-minimal-gift-box',
    title: 'ชุดของฝากส้มลิ้ม พรีเมียม',
    shortDescription: 'เซตของขวัญ 2 กระปุก (สูตรดั้งเดิม + ทรงดอกไม้) พร้อมกล่องมินิมอลสีขาว-ส้ม',
    description: `
      <p>ชุดของฝากสุดประทับใจที่ออกแบบแพ็กเกจจิ้งสไตล์โมเดิร์นมินิมอล ภายในประกอบด้วยส้มลิ้มสูตรดั้งเดิมและส้มลิ้มทรงดอกไม้ อย่างละ 1 กระปุก</p>
      <p><strong>เหมาะสำหรับ:</strong> มอบเป็นของขวัญให้ผู้ใหญ่ ของฝากเทศกาล หรือของที่ระลึกที่ดูดีและอร่อยถูกปากทุกวัย</p>
    `,
    price: 289,
    originalPrice: 340,
    imageUrl: assetUrl('images/product-gift-set.png'),
    categorySlug: 'gift-sets',
    categoryName: 'ชุดของฝากส้มลิ้ม',
    tiktokUrl: 'https://www.tiktok.com/@somlim.official',
    isFeatured: true,
    format: 'ชุดของฝาก',
    weight: '350 กรัม',
    inStock: true,
  },
  {
    id: 104,
    slug: 'somlim-chili-salt-160g',
    title: 'ส้มลิ้มคลุกพริกเกลือ แซ่บกลมกล่อม',
    shortDescription: 'รสชาติจัดจ้านลงตัว หวานอมเปรี้ยวตัดเค็มเผ็ดนิดๆ กระตุ้นความสดชื่น',
    description: `
      <p>ความลงตัวระหว่างมะม่วงกวนรสธรรมชาติกับพริกเกลือสูตรเฉพาะของทางร้าน เผ็ดนิด เค็มหน่อย ตัดกับความเปรี้ยวหวานของมะม่วงสุกอย่างพอดิบพอดี</p>
      <p><strong>แนะนำ:</strong> เหมาะสำหรับผู้ที่ชอบรสชาติจี๊ดจ๊าด ทานแก้ง่วงช่วงบ่ายได้อย่างดีเยี่ยม</p>
    `,
    price: 139,
    originalPrice: null,
    imageUrl: assetUrl('images/product-spicy-mango.png'),
    categorySlug: 'flower-bites',
    categoryName: 'มะม่วงกวนทรงดอกไม้/คำพอดี',
    tiktokUrl: 'https://www.tiktok.com/@somlim.official',
    isFeatured: false,
    format: 'พอดีคำ',
    weight: '160 กรัม',
    inStock: true,
  },
  {
    id: 105,
    slug: 'somlim-classic-sheet-250g',
    title: 'ส้มลิ้มแผ่นบาง ตากแดดธรรมชาติ',
    shortDescription: 'แผ่นบางเคี้ยวเพลิน หอมกลิ่นแดดอ่อนๆ รสชาติเข้มข้นเต็มคำแบบต้นตำรับ',
    description: `
      <p>ส้มลิ้มแบบแผ่นบางสูตรโบราณที่รีดความหนาอย่างสม่ำเสมอแล้วนำไปตากในโรงอบพลังงานแสงอาทิตย์ระบบปิด สะอาด ปลอดภัย ไร้ฝุ่นละออง</p>
      <p><strong>รสสัมผัส:</strong> เนื้อหนึบเคี้ยวเพลิน ไม่แข็งกระด้าง และไม่ติดฟัน</p>
    `,
    price: 159,
    originalPrice: 179,
    imageUrl: assetUrl('images/product-classic-roll.png'),
    categorySlug: 'traditional',
    categoryName: 'มะม่วงกวนสูตรดั้งเดิม',
    tiktokUrl: 'https://www.tiktok.com/@somlim.official',
    isFeatured: false,
    format: 'แบบแผ่น',
    weight: '250 กรัม',
    inStock: true,
  },
  {
    id: 106,
    slug: 'somlim-family-duo-pack',
    title: 'เซตสุดคุ้ม ส้มลิ้มคู่หู 2 สไตล์',
    shortDescription: 'รวมรสชาติดั้งเดิมและรสพริกเกลือในเซตเดียว อิ่มอร่อยคุ้มค่าทั้งครอบครัว',
    description: `
      <p>จับคู่ความอร่อยสองสไตล์ระหว่างส้มลิ้มสูตรดั้งเดิมรสละมุน และส้มลิ้มคลุกพริกเกลือสุดจี๊ด ให้คุณเลือกทานได้ตามอารมณ์ในทุกวัน</p>
      <p><strong>ความคุ้มค่า:</strong> ราคาพิเศษเมื่อสั่งซื้อเป็นชุด พร้อมจัดส่งฟรีทั่วประเทศ</p>
    `,
    price: 249,
    originalPrice: 280,
    imageUrl: assetUrl('images/product-gift-set.png'),
    categorySlug: 'gift-sets',
    categoryName: 'ชุดของฝากส้มลิ้ม',
    tiktokUrl: 'https://www.tiktok.com/@somlim.official',
    isFeatured: false,
    format: 'ชุดของฝาก',
    weight: '360 กรัม',
    inStock: true,
  },
];

export const mockArticles: Article[] = [
  {
    id: 201,
    slug: 'how-we-select-mangoes',
    title: 'เคล็ดลับการคัดเลือกมะม่วงสุก ให้ได้ส้มลิ้มที่หอมหวานโดยไม่ต้องเติมน้ำตาลเพิ่ม',
    excerpt: 'ทำไมส้มลิ้มถึงมีรสหวานอมเปรี้ยวที่ละมุนกว่าทั่วไป? คำตอบอยู่ที่การผสมผสานสายพันธุ์มะม่วงและจังหวะการเก็บเกี่ยว',
    content: `
      <p>หัวใจสำคัญของมะม่วงกวนส้มลิ้มไม่ได้อยู่ที่การปรุงแต่ง แต่อยู่ที่การคัดเลือกวัตถุดิบตั้งแต่วันแรกที่เก็บจากสวน</p>
      <p>เราเลือกใช้มะม่วงแก้วขมิ้นและมะม่วงน้ำดอกไม้สุกงอมตามธรรมชาติในสัดส่วนที่พอดี มะม่วงแก้วขมิ้นให้ความหอมและรสเปรี้ยวสดชื่น ส่วนมะม่วงน้ำดอกไม้ให้เนื้อสัมผัสที่เนียนละเอียดและรสหวานนุ่มนวล</p>
      <p>เมื่อนำมาปั่นรวมและเคี่ยวด้วยไฟอ่อนๆ น้ำตาลธรรมชาติในผลไม้จะค่อยๆ เข้มข้นขึ้น ทำให้ได้รสชาติที่กลมกล่อมโดยไม่ต้องพึ่งสารแต่งกลิ่นหรือน้ำตาลทรายปริมาณมาก</p>
    `,
    coverImageUrl: assetUrl('images/story-orchard.png'),
    publishedAt: '2026-11-18',
    readTime: '3 นาที',
  },
  {
    id: 202,
    slug: 'slow-simmering-craftsmanship',
    title: 'จากสวนสู่กระทะทองเหลือง: ศิลปะการกวนมะม่วง 6 ชั่วโมงที่เร่งไม่ได้',
    excerpt: 'เบื้องหลังเนื้อสัมผัสหนึบหนับไม่ติดฟัน คือการควบคุมอุณหภูมิและการกวนอย่างต่อเนื่องด้วยความใส่ใจ',
    content: `
      <p>การทำส้มลิ้มให้อร่อยและสีสวยเป็นสีเหลืองอำพันตามธรรมชาตินั้นต้องอาศัยเวลาและความอดทน หากใช้ไฟแรงเกินไป เนื้อมะม่วงจะไหม้และมีสีคล้ำเสียรสชาติ</p>
      <p>ทีมงานของเราจะค่อยๆ กวนเนื้อมะม่วงด้วยไฟอ่อนสม่ำเสมอเป็นเวลากว่า 5–6 ชั่วโมง จนน้ำระเหยออกพอดี จากนั้นจึงนำไปรีดและตากในโดมอบพลังงานแสงอาทิตย์ระบบปิดที่สะอาด ปลอดฝุ่น เพื่อคงคุณค่าและกลิ่นหอมของมะม่วงแท้ไว้มากที่สุด</p>
    `,
    coverImageUrl: assetUrl('images/hero-somlim.png'),
    publishedAt: '2026-11-25',
    readTime: '4 นาที',
  },
  {
    id: 203,
    slug: 'how-to-store-somlim',
    title: 'วิธีเก็บรักษามะม่วงกวนส้มลิ้ม ให้อร่อยหนึบหนับเหมือนเพิ่งกวนใหม่',
    excerpt: 'ส้มลิ้มไม่ใส่วัตถุกันเสีย แล้วควรเก็บอย่างไรให้คงความนุ่มและรสชาติได้นานหลายสัปดาห์? มาดูคำแนะนำง่ายๆ กันครับ',
    content: `
      <p>เพราะส้มลิ้มผลิตจากธรรมชาติ 100% ปราศจากสารกันบูด การเก็บรักษาที่ถูกวิธีจึงช่วยให้คุณเพลิดเพลินกับความอร่อยได้นานขึ้น:</p>
      <ul>
        <li><strong>อุณหภูมิห้อง:</strong> เก็บในภาชนะปิดสนิท หลีกเลี่ยงแสงแดดโดยตรงและความชื้น สามารถเก็บได้นาน 3–4 สัปดาห์</li>
        <li><strong>ในตู้เย็น:</strong> หากต้องการเก็บไว้นาน 2–3 เดือน สามารถแช่ในตู้เย็นช่องธรรมดาได้ และนำออกมาวางไว้ที่อุณหภูมิห้องสัก 10 นาทีก่อนทาน เนื้อจะกลับมานุ่มหนึบเหมือนเดิม</li>
      </ul>
    `,
    coverImageUrl: assetUrl('images/product-flower-bite.png'),
    publishedAt: '2026-12-03',
    readTime: '2 นาที',
  },
];
