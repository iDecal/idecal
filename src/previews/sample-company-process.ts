import type { ComponentProps } from 'astro/types';
import type CompanyCollage from '../components/blocks/CompanyCollage.astro';
import type Process from '../components/blocks/Process.astro';

export const sampleCollage = {
  eyebrow: 'Giới thiệu iDecal',
  title: 'Tư vấn và thi công decal theo từng không gian',
  description: 'iDecal khảo sát bề mặt và nhu cầu sử dụng để đề xuất mẫu decal phù hợp cho cửa kính, vách văn phòng và nội thất.',
  primaryImage: {
    src: '/images/Banner/gioi-thieu-idecal.webp',
    alt: 'Hình ảnh giới thiệu iDecal',
    width: 1600,
    height: 1066,
  },
  secondaryImage: {
    src: '/images/van-phong/office-glass-01.webp',
    alt: 'Vách kính văn phòng dán decal mờ',
    width: 881,
    height: 768,
  },
  stat: { value: '200+', label: 'Công ty nội thất đối tác' },
  attribution: { name: 'Đội ngũ iDecal', role: 'Tư vấn và thi công decal' },
} satisfies ComponentProps<typeof CompanyCollage>;

export const sampleStaggeredProcess = {
  eyebrow: 'Quy trình tư vấn và thi công',
  title: 'Từ tư vấn đến thi công decal',
  variant: 'v3',
  steps: [
    { title: 'Trao đổi nhu cầu', description: 'Gửi ảnh bề mặt, kích thước và nhu cầu sử dụng để iDecal tư vấn loại decal phù hợp.', icon: 'consultation' },
    { title: 'Khảo sát và báo giá', description: 'Kiểm tra hiện trạng, thống nhất mẫu và báo giá theo diện tích, vật liệu cùng yêu cầu thi công.', icon: 'design' },
    { title: 'Thi công và bàn giao', description: 'Dán decal theo mẫu đã duyệt, kiểm tra mép dán và hướng dẫn vệ sinh khi bàn giao.', icon: 'installation' },
  ],
} satisfies ComponentProps<typeof Process>;
