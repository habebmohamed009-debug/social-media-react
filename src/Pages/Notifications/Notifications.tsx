
import { Avatar, Button, Card, Chip } from "@heroui/react";
import {
  Bell,
  CheckCheck,
  MessageCircle,
  MoreHorizontal,
  Share2,
  ThumbsUp,
  UserPlus,
} from "lucide-react";

export default function Notifications() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-4 p-4 sm:p-6">
      {/* Header & Filter Card */}
      <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <Card.Content className="space-y-4 p-4 sm:p-5">
          {/* Top Row: Title, Unread Badge & Mark All Read */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Bell className="size-5" strokeWidth={2} />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    Notifications
                  </h1>
                  <Chip className="h-5 rounded-full bg-blue-50 px-2 text-[11px] font-bold text-blue-600">
                    3 unread
                  </Chip>
                </div>
                <p className="text-xs text-slate-500">
                  Stay updated on likes, comments, follows, and shares.
                </p>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-blue-600"
            >
              <CheckCheck className="size-4 shrink-0" strokeWidth={2} />
              Mark all as read
            </Button>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-100/80 p-1">
            <Button
              variant="ghost"
              className="h-8 shrink-0 rounded-lg bg-white px-3.5 text-xs font-semibold text-blue-600 shadow-sm hover:bg-white sm:text-sm"
            >
              All
            </Button>

            <Button
              variant="ghost"
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 sm:text-sm"
            >
              Unread
              <span className="inline-flex size-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                3
              </span>
            </Button>

            <Button
              variant="ghost"
              className="h-8 shrink-0 rounded-lg px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 sm:text-sm"
            >
              Likes
            </Button>

            <Button
              variant="ghost"
              className="h-8 shrink-0 rounded-lg px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 sm:text-sm"
            >
              Comments
            </Button>

            <Button
              variant="ghost"
              className="h-8 shrink-0 rounded-lg px-3.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 sm:text-sm"
            >
              Follows
            </Button>
          </div>
        </Card.Content>
      </Card>

      {/* Notifications List Card */}
      <Card className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <Card.Content className="p-0">
          {/* Unread Section */}
          <div className="divide-y divide-slate-100">
            <div className="px-4 py-2.5 sm:px-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                New
              </span>
            </div>

            {/* 1. Unread - Like */}
            <div className="flex items-start gap-3.5 bg-blue-50/45 px-4 py-3.5 transition-colors hover:bg-blue-50/75 sm:px-5">
              <div className="relative shrink-0">
                <Avatar className="size-11 ring-1 ring-slate-200/80">
                  <Avatar.Image
                    src="https://i.pravatar.cc/150?u=saraali"
                    alt="Sara Ali"
                    className="object-cover object-top"
                  />
                  <Avatar.Fallback className="bg-slate-200 text-xs font-bold text-slate-700">
                    SA
                  </Avatar.Fallback>
                </Avatar>
                <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-blue-600 text-white ring-2 ring-white">
                  <ThumbsUp className="size-2.5 fill-current" strokeWidth={2} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-800">
                  <span className="font-bold text-slate-900">Sara Ali</span>{" "}
                  liked your post{" "}
                  <span className="font-medium text-slate-600">
                    &ldquo;Just finished building my first React social
                    feed...&rdquo;
                  </span>
                </p>
                <span className="mt-1 inline-block text-xs font-semibold text-blue-600">
                  2m ago
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-center">
                <span
                  aria-label="Unread"
                  className="size-2.5 rounded-full bg-blue-600"
                />
                <Button
                  variant="ghost"
                  isIconOnly
                  aria-label="Notification options"
                  className="size-8 rounded-full text-slate-400 hover:bg-white hover:text-slate-600"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* 2. Unread - Comment */}
            <div className="flex items-start gap-3.5 bg-blue-50/45 px-4 py-3.5 transition-colors hover:bg-blue-50/75 sm:px-5">
              <div className="relative shrink-0">
                <Avatar className="size-11 ring-1 ring-slate-200/80">
                  <Avatar.Image
                    src="https://i.pravatar.cc/150?u=omarhassan"
                    alt="Omar Hassan"
                    className="object-cover object-top"
                  />
                  <Avatar.Fallback className="bg-slate-200 text-xs font-bold text-slate-700">
                    OH
                  </Avatar.Fallback>
                </Avatar>
                <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white">
                  <MessageCircle className="size-2.5 fill-current" strokeWidth={2} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-800">
                  <span className="font-bold text-slate-900">Omar Hassan</span>{" "}
                  commented on your post:
                </p>
                <p className="mt-1.5 rounded-xl bg-white/80 px-3 py-1.5 text-xs text-slate-600 ring-1 ring-slate-200/70 line-clamp-2">
                  &ldquo;Great progress — keep going!&rdquo;
                </p>
                <span className="mt-1.5 inline-block text-xs font-semibold text-blue-600">
                  18m ago
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-center">
                <span
                  aria-label="Unread"
                  className="size-2.5 rounded-full bg-blue-600"
                />
                <Button
                  variant="ghost"
                  isIconOnly
                  aria-label="Notification options"
                  className="size-8 rounded-full text-slate-400 hover:bg-white hover:text-slate-600"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* 3. Unread - Follow */}
            <div className="flex items-start gap-3.5 bg-blue-50/45 px-4 py-3.5 transition-colors hover:bg-blue-50/75 sm:px-5">
              <div className="relative shrink-0">
                <Avatar className="size-11 ring-1 ring-slate-200/80">
                  <Avatar.Image
                    src="https://i.pravatar.cc/150?u=nouribrahim"
                    alt="Nour Ibrahim"
                    className="object-cover object-top"
                  />
                  <Avatar.Fallback className="bg-slate-200 text-xs font-bold text-slate-700">
                    NI
                  </Avatar.Fallback>
                </Avatar>
                <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-violet-500 text-white ring-2 ring-white">
                  <UserPlus className="size-2.5" strokeWidth={2.5} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-800">
                  <span className="font-bold text-slate-900">Nour Ibrahim</span>{" "}
                  started following you.
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    className="h-7 rounded-full bg-blue-600 px-3.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Follow back
                  </Button>
                  <span className="text-xs font-semibold text-blue-600">
                    1h ago
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-center">
                <span
                  aria-label="Unread"
                  className="size-2.5 rounded-full bg-blue-600"
                />
                <Button
                  variant="ghost"
                  isIconOnly
                  aria-label="Notification options"
                  className="size-8 rounded-full text-slate-400 hover:bg-white hover:text-slate-600"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* Earlier Section */}
            <div className="bg-slate-50/50 px-4 py-2.5 sm:px-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Earlier
              </span>
            </div>

            {/* 4. Read - Share (with post thumbnail) */}
            <div className="flex items-start gap-3.5 bg-white px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5">
              <div className="relative shrink-0">
                <Avatar className="size-11 ring-1 ring-slate-200/80">
                  <Avatar.Image
                    src="https://i.pravatar.cc/150?u=youssefmahmoud"
                    alt="Youssef Mahmoud"
                    className="object-cover object-top"
                  />
                  <Avatar.Fallback className="bg-slate-200 text-xs font-bold text-slate-700">
                    YM
                  </Avatar.Fallback>
                </Avatar>
                <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-amber-500 text-white ring-2 ring-white">
                  <Share2 className="size-2.5" strokeWidth={2.5} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-700">
                  <span className="font-bold text-slate-900">
                    Youssef Mahmoud
                  </span>{" "}
                  shared your post.
                </p>
                <span className="mt-1 inline-block text-xs text-slate-400">
                  5h ago
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-center">
                <img
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=120&q=60"
                  alt="Post thumbnail"
                  className="hidden size-11 rounded-lg border border-slate-200/80 object-cover sm:block"
                />
                <Button
                  variant="ghost"
                  isIconOnly
                  aria-label="Notification options"
                  className="size-8 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* 5. Read - Multiple Likes */}
            <div className="flex items-start gap-3.5 bg-white px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5">
              <div className="relative shrink-0">
                <Avatar className="size-11 ring-1 ring-slate-200/80">
                  <Avatar.Image
                    src="https://i.pravatar.cc/150?u=alaaashraf"
                    alt="Alaa Ashraf"
                    className="object-cover object-top"
                  />
                  <Avatar.Fallback className="bg-slate-200 text-xs font-bold text-slate-700">
                    AA
                  </Avatar.Fallback>
                </Avatar>
                <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-blue-600 text-white ring-2 ring-white">
                  <ThumbsUp className="size-2.5 fill-current" strokeWidth={2} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-700">
                  <span className="font-bold text-slate-900">Alaa Ashraf</span>{" "}
                  and <span className="font-bold text-slate-900">4 others</span>{" "}
                  liked your post.
                </p>
                <span className="mt-1 inline-block text-xs text-slate-400">
                  1d ago
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-center">
                <Button
                  variant="ghost"
                  isIconOnly
                  aria-label="Notification options"
                  className="size-8 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* 6. Read - Reply */}
            <div className="flex items-start gap-3.5 bg-white px-4 py-3.5 transition-colors hover:bg-slate-50 sm:px-5">
              <div className="relative shrink-0">
                <Avatar className="size-11 ring-1 ring-slate-200/80">
                  <Avatar.Image
                    src="https://i.pravatar.cc/150?u=ahmedmutti"
                    alt="Ahmed Abd Al-Rahman"
                    className="object-cover object-top"
                  />
                  <Avatar.Fallback className="bg-slate-200 text-xs font-bold text-slate-700">
                    AA
                  </Avatar.Fallback>
                </Avatar>
                <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white">
                  <MessageCircle className="size-2.5 fill-current" strokeWidth={2} />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-slate-700">
                  <span className="font-bold text-slate-900">
                    Ahmed Abd Al-Rahman
                  </span>{" "}
                  replied to your comment:
                </p>
                <p className="mt-1.5 rounded-xl bg-slate-50 px-3 py-1.5 text-xs text-slate-600 ring-1 ring-slate-200/60 line-clamp-2">
                  &ldquo;HeroUI v3 uses Card.Content instead of CardBody.&rdquo;
                </p>
                <span className="mt-1.5 inline-block text-xs text-slate-400">
                  2d ago
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2 self-center">
                <Button
                  variant="ghost"
                  isIconOnly
                  aria-label="Notification options"
                  className="size-8 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Footer Button */}
          <div className="border-t border-slate-100 p-3.5">
            <Button
              variant="outline"
              className="h-10 w-full rounded-xl border-slate-200/80 bg-slate-50/80 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              View earlier notifications
            </Button>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}
