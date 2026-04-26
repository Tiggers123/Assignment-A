import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const blogSeeds = [
  {
    title: 'เทคนิคการเขียน Blog ให้อ่านง่าย',
    slug: 'thai-blog-writing-tips',
    excerpt: 'รวมหลักการวางหัวข้อ ย่อหน้า และการใช้ภาพประกอบเพื่อให้บทความอ่านลื่นขึ้น',
    content:
      'การเขียน Blog ที่ดีควรเริ่มจากการวางโครงเรื่องให้ชัดเจน เลือกหัวข้อย่อยที่ช่วยให้ผู้อ่านสแกนเนื้อหาได้เร็ว และใช้ภาพประกอบเพื่อแบ่งจังหวะของบทความ นอกจากนี้ควรเขียนย่อหน้าให้สั้น กระชับ และสรุปประเด็นสำคัญไว้ตอนท้ายเพื่อช่วยให้ผู้อ่านจดจำสาระของบทความได้ดีขึ้น',
    coverImageUrl: '/uploads/seed/cover-1.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-10T09:00:00.000Z'),
  },
  {
    title: 'แนวทางออกแบบหน้าเว็บ Blog สำหรับมือถือ',
    slug: 'mobile-blog-layout-guide',
    excerpt: 'สรุปการจัดองค์ประกอบหน้าเว็บให้เหมาะกับจอเล็ก อ่านง่าย และยังดูเป็นระบบ',
    content:
      'สำหรับหน้าจอมือถือ การใช้ระยะห่างที่พอเหมาะ ปุ่มที่แตะง่าย และตัวอักษรที่อ่านสบายเป็นสิ่งสำคัญมาก การจัดลำดับข้อมูลควรเริ่มจากชื่อบทความ วันที่โพสต์ ภาพปก และเนื้อหาอย่างย่อ จากนั้นจึงค่อยเปิดทางให้ผู้ใช้กดอ่านต่อเพื่อรักษาความชัดเจนของหน้าเว็บ',
    coverImageUrl: '/uploads/seed/cover-2.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-14T09:00:00.000Z'),
  },
  {
    title: 'ตัวอย่างบทความที่ยังไม่เผยแพร่',
    slug: 'draft-blog-example',
    excerpt: 'บทความนี้ใช้ทดสอบสถานะ draft และจะไม่แสดงบนหน้า public',
    content:
      'บทความนี้ถูกสร้างขึ้นเพื่อทดสอบระบบ publish และ unpublish ของ admin panel โดยค่าของ isPublished จะเป็น false ทำให้ผู้ใช้ทั่วไปไม่สามารถเห็นบทความนี้บนหน้ารวม Blog หรือหน้ารายละเอียดได้',
    coverImageUrl: '/uploads/seed/cover-3.svg',
    isPublished: false,
    publishedAt: null,
  },
  {
    title: 'วิธีตั้งชื่อหัวข้อให้น่ากดอ่านมากขึ้น',
    slug: 'better-blog-headline-writing',
    excerpt: 'การตั้งชื่อบทความที่ดีช่วยเพิ่มโอกาสให้คนกดเข้าอ่านและเข้าใจเนื้อหาได้เร็วขึ้น',
    content:
      'หัวข้อบทความควรสื่อสารให้ชัดว่าผู้อ่านจะได้อะไรจากบทความนั้น หลีกเลี่ยงชื่อที่กว้างเกินไป และควรใช้คำที่กระชับ อ่านแล้วเข้าใจทันทีว่าบทความเกี่ยวกับอะไร การใส่ตัวเลขหรือคำที่สื่อประโยชน์ก็ช่วยให้หัวข้อดูน่าสนใจขึ้นได้',
    coverImageUrl: '/uploads/seed/cover-1.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-15T09:00:00.000Z'),
  },
  {
    title: 'การเลือกภาพปกให้เข้ากับเนื้อหา Blog',
    slug: 'choose-blog-cover-image',
    excerpt: 'ภาพปกเป็นจุดแรกที่ดึงสายตา จึงควรสื่ออารมณ์และเนื้อหาของบทความให้ตรงกัน',
    content:
      'ภาพปกที่ดีควรมีความชัดเจน ไม่รกเกินไป และสัมพันธ์กับหัวข้อของบทความ หากบทความเป็นแนวให้ความรู้ อาจใช้ภาพที่ดูเป็นระเบียบและอ่านง่าย แต่ถ้าเป็นบทความสร้างแรงบันดาลใจ อาจเลือกภาพที่มีอารมณ์มากขึ้นเพื่อช่วยกำหนดโทนของเนื้อหา',
    coverImageUrl: '/uploads/seed/cover-2.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-16T09:00:00.000Z'),
  },
  {
    title: 'เขียนย่อหน้าอย่างไรไม่ให้บทความยาวน่าเบื่อ',
    slug: 'how-to-break-blog-paragraphs',
    excerpt: 'การแบ่งย่อหน้าให้ดีช่วยให้เนื้อหาอ่านง่ายขึ้นมาก โดยเฉพาะบนมือถือ',
    content:
      'ย่อหน้าที่สั้นและมีประเด็นเดียวชัดเจนจะช่วยให้ผู้อ่านไม่รู้สึกเหนื่อยเกินไปเมื่อต้องอ่านบทความยาว การแบ่งประโยคสำคัญออกมาเป็นย่อหน้าใหม่ หรือใช้หัวข้อย่อยแทรกเป็นช่วง ๆ จะช่วยให้เนื้อหามีจังหวะและลื่นไหลมากขึ้น',
    coverImageUrl: '/uploads/seed/cover-3.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-17T09:00:00.000Z'),
  },
  {
    title: 'วางโครงบทความก่อนเขียนช่วยอะไรบ้าง',
    slug: 'why-blog-outline-matters',
    excerpt: 'outline ที่ดีช่วยลดการเขียนวนและทำให้บทความมีโครงสร้างชัดเจนมากขึ้น',
    content:
      'ก่อนเริ่มเขียนจริง การวางโครงบทความจะช่วยให้เราเห็นภาพรวมของเนื้อหา รู้ว่าควรเปิดเรื่องอย่างไร มีประเด็นหลักอะไรบ้าง และควรสรุปตอนจบแบบไหน วิธีนี้ช่วยลดการหลงประเด็นและทำให้การเรียบเรียงเนื้อหาดูเป็นระบบมากขึ้น',
    coverImageUrl: '/uploads/seed/cover-1.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-18T09:00:00.000Z'),
  },
  {
    title: 'ปรับโทนภาษาใน Blog ให้เหมาะกับผู้อ่าน',
    slug: 'adjust-blog-tone-for-readers',
    excerpt: 'บางบทความควรใช้ภาษาทางการ แต่บางบทความจะอ่านสนุกกว่าถ้าใช้ภาษาที่เป็นกันเอง',
    content:
      'การเลือกโทนภาษาให้เหมาะกับกลุ่มผู้อ่านเป็นเรื่องสำคัญ หากเขียนเพื่ออธิบายแนวคิดเชิงวิชาการ อาจต้องใช้ภาษาที่รัดกุมมากขึ้น แต่ถ้าเขียนเพื่อแชร์ประสบการณ์หรือเคล็ดลับทั่วไป การใช้ภาษาที่เป็นธรรมชาติและเข้าถึงง่ายจะช่วยให้บทความน่าอ่านกว่าเดิม',
    coverImageUrl: '/uploads/seed/cover-2.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-19T09:00:00.000Z'),
  },
  {
    title: 'เทคนิคสรุปท้ายบทความให้คนจำประเด็นได้',
    slug: 'effective-blog-summary-techniques',
    excerpt: 'การสรุปที่ดีไม่ใช่แค่พูดซ้ำ แต่คือการย้ำใจความหลักอย่างกระชับและชัดเจน',
    content:
      'ช่วงท้ายของบทความคือจุดที่ช่วยตอกย้ำสิ่งที่ผู้อ่านเพิ่งอ่านมา หากสามารถสรุปประเด็นสำคัญให้สั้นและตรงได้ จะช่วยให้ผู้อ่านจดจำเนื้อหาได้ง่ายขึ้น บางครั้งการปิดท้ายด้วยข้อคิดหรือคำถามสั้น ๆ ก็ช่วยเพิ่มพลังให้บทความได้เช่นกัน',
    coverImageUrl: '/uploads/seed/cover-3.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-20T09:00:00.000Z'),
  },
  {
    title: 'การใช้สีและ spacing ในหน้า Blog ให้สบายตา',
    slug: 'blog-color-and-spacing-guide',
    excerpt: 'สีพื้นหลัง ระยะห่าง และขนาดตัวอักษร ส่งผลต่อประสบการณ์อ่านมากกว่าที่คิด',
    content:
      'หน้า Blog ที่ดีไม่จำเป็นต้องมีลูกเล่นเยอะ แต่ต้องอ่านสบาย สีพื้นหลังไม่ควรตัดกับตัวอักษรมากเกินไป ระยะห่างระหว่างหัวข้อ ย่อหน้า และองค์ประกอบต่าง ๆ ควรมีความสม่ำเสมอเพื่อให้หน้าเว็บดูเป็นระเบียบและใช้งานง่าย',
    coverImageUrl: '/uploads/seed/cover-1.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-21T09:00:00.000Z'),
  },
  {
    title: 'ข้อผิดพลาดที่พบบ่อยเวลาเริ่มทำ Blog',
    slug: 'common-beginner-blog-mistakes',
    excerpt: 'มือใหม่มักพลาดเรื่องหัวข้อกว้างเกินไป เนื้อหายาวเกินจำเป็น และขาดการจัดลำดับข้อมูล',
    content:
      'หนึ่งในข้อผิดพลาดที่พบบ่อยคือเริ่มเขียนทันทีโดยไม่วางโครง ทำให้บทความกระจัดกระจายและยาวเกินจำเป็น อีกเรื่องคือการใช้ย่อหน้าที่ยาวมากจนอ่านยาก โดยเฉพาะบนมือถือ หากแก้สองจุดนี้ได้ คุณภาพของบทความจะดีขึ้นอย่างเห็นได้ชัด',
    coverImageUrl: '/uploads/seed/cover-2.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-22T09:00:00.000Z'),
  },
  {
    title: 'ออกแบบหน้า detail ของ Blog ให้ข้อมูลครบแต่ไม่แน่น',
    slug: 'balanced-blog-detail-page',
    excerpt: 'หน้ารายละเอียดที่ดีต้องจัดลำดับข้อมูลให้อ่านง่าย ทั้งรูปปก วันที่โพสต์ เนื้อหา และ comment',
    content:
      'การออกแบบหน้า detail ควรให้ผู้อ่านเห็นข้อมูลสำคัญก่อน เช่น ชื่อบทความ วันที่โพสต์ และภาพปก จากนั้นจึงค่อยนำเสนอเนื้อหาเต็มและส่วน comment ด้านล่าง การคุม spacing และความกว้างของคอลัมน์จะช่วยให้หน้าไม่แน่นเกินไปและยังคงอ่านสบาย',
    coverImageUrl: '/uploads/seed/cover-3.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-23T09:00:00.000Z'),
  },
  {
    title: 'การจัดการ slug ให้เป็นมิตรกับทั้งคนและระบบ',
    slug: 'friendly-blog-slug-management',
    excerpt: 'slug ที่ดีควรอ่านเข้าใจง่าย สั้นพอดี และไม่เปลี่ยนบ่อยเกินไปหลังเผยแพร่',
    content:
      'slug เป็นส่วนสำคัญของ URL และช่วยให้ลิงก์ของบทความดูเป็นระเบียบ หากตั้ง slug ให้สั้น ชัด และสื่อความหมายได้ ก็จะช่วยทั้งเรื่อง UX และการจัดการระบบในภายหลัง นอกจากนี้ควรหลีกเลี่ยงการเปลี่ยน slug บ่อยโดยไม่จำเป็น',
    coverImageUrl: '/uploads/seed/cover-1.svg',
    isPublished: true,
    publishedAt: new Date('2026-04-24T09:00:00.000Z'),
  },
];

const gallerySeeds: Record<string, string[]> = {
  'thai-blog-writing-tips': [
    '/uploads/seed/gallery-1.svg',
    '/uploads/seed/gallery-2.svg',
    '/uploads/seed/gallery-3.svg',
    '/uploads/seed/gallery-4.svg',
    '/uploads/seed/gallery-5.svg',
    '/uploads/seed/gallery-6.svg',
  ],
  'balanced-blog-detail-page': [
    '/uploads/seed/gallery-2.svg',
    '/uploads/seed/gallery-3.svg',
    '/uploads/seed/gallery-4.svg',
    '/uploads/seed/gallery-5.svg',
    '/uploads/seed/gallery-6.svg',
    '/uploads/seed/gallery-1.svg',
  ],
};

async function syncBlogImages(slug: string, imageUrls: string[]) {
  const blog = await prisma.blog.findUnique({
    where: { slug },
    select: { id: true },
  });

  if (!blog) {
    return null;
  }

  await prisma.blogImage.deleteMany({
    where: { blogId: blog.id },
  });

  await prisma.blogImage.createMany({
    data: imageUrls.map((imageUrl, index) => ({
      blogId: blog.id,
      imageUrl,
      sortOrder: index + 1,
    })),
  });

  return blog;
}

async function main() {
  const passwordHash = await bcrypt.hash('admin1234', 10);

  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: { passwordHash },
    create: {
      username: 'admin',
      passwordHash,
    },
  });

  for (const blog of blogSeeds) {
    await prisma.blog.upsert({
      where: { slug: blog.slug },
      update: {
        title: blog.title,
        excerpt: blog.excerpt,
        content: blog.content,
        coverImageUrl: blog.coverImageUrl,
        isPublished: blog.isPublished,
        publishedAt: blog.publishedAt,
      },
      create: blog,
    });
  }

  const firstBlog = await syncBlogImages(
    'thai-blog-writing-tips',
    gallerySeeds['thai-blog-writing-tips'],
  );

  if (!firstBlog) {
    return;
  }

  await syncBlogImages('balanced-blog-detail-page', gallerySeeds['balanced-blog-detail-page']);

  const approvedCommentCount = await prisma.comment.count({
    where: {
      blogId: firstBlog.id,
      authorName: 'สมชาย',
      content: 'บทความนี้ดีมาก 2026',
    },
  });

  if (approvedCommentCount === 0) {
    await prisma.comment.create({
      data: {
        blogId: firstBlog.id,
        authorName: 'สมชาย',
        content: 'บทความนี้ดีมาก 2026',
        status: 'approved',
      },
    });
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
