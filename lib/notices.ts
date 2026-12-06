
import { connectDB } from "@/lib/mongodb";
import Notice from "@/models/Notice";

export type Notice = {
  id: string;
  title: string;
  author: string;
  content: string;
  createdAt: string;
  views: number;
};

// 공지사항 목록 조회
export async function getNotices(): Promise<Notice[]> {
  await connectDB();

  const notices = await Notice.find()
    .sort({ _id: -1 })
    .lean();

  return notices.map((notice) => ({
    id: notice._id.toString(),
    title: notice.title,
    author: notice.author,
    content: notice.content,
    createdAt: new Date(notice.createdAt).toISOString().slice(0, 10),
    views: notice.views,
  }));
}

// 공지사항 상세 조회
export async function getNotice(
  id: string
): Promise<Notice | undefined> {
  await connectDB();

  if (!/^[a-f\d]{24}$/i.test(id)) {
    return undefined;
  }

  const notice = await Notice.findById(id).lean();

  if (!notice) return undefined;

  return {
    id: notice._id.toString(),
    title: notice.title,
    author: notice.author,
    content: notice.content,
    createdAt: new Date(notice.createdAt).toISOString().slice(0, 10),
    views: notice.views,
  };
}

// 공지사항 작성
export async function createNotice(input: {
  title: string;
  author: string;
  content: string;
}): Promise<Notice> {
  await connectDB();

  const notice = await Notice.create({
    title: input.title,
    author: input.author,
    content: input.content,
  });

  return {
    id: notice._id.toString(),
    title: notice.title,
    author: notice.author,
    content: notice.content,
    createdAt: notice.createdAt.toISOString().slice(0, 10),
    views: notice.views,
  };
}

// 조회수 증가
export async function increaseNoticeViews(
  id: string
): Promise<void> {
  await connectDB();

  if (!/^[a-f\d]{24}$/i.test(id)) {
    return;
  }

  await Notice.findByIdAndUpdate(id, {
    $inc: { views: 1 },
  });
}
