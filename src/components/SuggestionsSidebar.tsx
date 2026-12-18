import { Avatar, Button, Card, Chip, Input } from "@heroui/react";
import { Users, Search, UserPlus } from "lucide-react";
export default function SuggestionsSidebar() {
  return (
    <>
        <Card className="w-full max-w-85 rounded-2xl border border-slate-100 bg-white shadow-sm sticky top-25">
          <Card.Content className="p-4 flex flex-col gap-3.5">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" strokeWidth={2} />
                <h2 className="text-[15px] font-bold text-slate-900">
                  Suggested Friends
                </h2>
              </div>

              <Chip className="bg-slate-100 h-6 min-w-6 px-1.5 text-xs font-bold text-slate-700">
                5
              </Chip>
            </div>

            {/* Search Input */}
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 shrink-0 absolute left-3 pointer-events-none" />
              <Input
                placeholder="Search friends..."
                className="w-full pl-9 pr-3 h-10 rounded-xl bg-slate-50/70 border border-slate-200/80 text-sm text-slate-700 placeholder:text-slate-400 focus:border-blue-500"
              />
            </div>

            {/* Friends List */}
            <div className="flex flex-col gap-2.5">
              {/* Card 1 */}
              <div className="rounded-2xl border border-slate-100 bg-white p-3 transition-colors hover:border-slate-200">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Avatar size="md" className="shrink-0">
                      <Avatar.Image
                        src="https://i.pravatar.cc/150?u=ahmedmutti"
                        alt="Ahmed Abd Al-Rahman"
                      />
                      <Avatar.Fallback>AA</Avatar.Fallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        Ahmed Abd Al-Rahman
                      </p>
                      <p className="text-xs text-slate-500 truncate">@ahmedmutti</p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-8 px-3 rounded-full text-xs font-semibold shrink-0 bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Follow
                  </Button>
                </div>

                <div className="mt-2.5">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                    635 followers
                  </span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl border border-slate-100 bg-white p-3 transition-colors hover:border-slate-200">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Avatar size="md" className="shrink-0">
                      <Avatar.Image
                        src="https://i.pravatar.cc/150?u=alaaashraf"
                        alt="Alaa Ashraf"
                      />
                      <Avatar.Fallback>AA</Avatar.Fallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        Alaa Ashraf
                      </p>
                      <p className="text-xs text-slate-500 truncate">@alaaashraf</p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-8 px-3 rounded-full text-xs font-semibold shrink-0 bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Follow
                  </Button>
                </div>

                <div className="mt-2.5">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                    523 followers
                  </span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl border border-slate-100 bg-white p-3 transition-colors hover:border-slate-200">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Avatar size="md" className="shrink-0">
                      <Avatar.Image
                        src="https://i.pravatar.cc/150?u=mrmo"
                        alt="MrMo"
                      />
                      <Avatar.Fallback>MM</Avatar.Fallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        MrMo
                      </p>
                      <p className="text-xs text-slate-500 truncate">@mrmo</p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-8 px-3 rounded-full text-xs font-semibold shrink-0 bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Follow
                  </Button>
                </div>

                <div className="mt-2.5">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                    412 followers
                  </span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="rounded-2xl border border-slate-100 bg-white p-3 transition-colors hover:border-slate-200">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Avatar size="md" className="shrink-0">
                      <Avatar.Image
                        src="https://i.pravatar.cc/150?u=gbngssssb"
                        alt="menna"
                      />
                      <Avatar.Fallback>ME</Avatar.Fallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        menna
                      </p>
                      <p className="text-xs text-slate-500 truncate">@gbngssssb</p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-8 px-3 rounded-full text-xs font-semibold shrink-0 bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Follow
                  </Button>
                </div>

                <div className="mt-2.5">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                    331 followers
                  </span>
                </div>
              </div>

              {/* Card 5 */}
              <div className="rounded-2xl border border-slate-100 bg-white p-3 transition-colors hover:border-slate-200">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <Avatar size="md" className="shrink-0">
                      <Avatar.Image
                        src="https://i.pravatar.cc/150?u=abdalla_diaa"
                        alt="abdalla diaa"
                      />
                      <Avatar.Fallback>AD</Avatar.Fallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        abdalla diaa
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        @abdalla_diaa
                      </p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    className="h-8 px-3 rounded-full text-xs font-semibold shrink-0 bg-blue-50 text-blue-600 hover:bg-blue-100"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Follow
                  </Button>
                </div>

                <div className="mt-2.5">
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                    316 followers
                  </span>
                </div>
              </div>
            </div>

            {/* Footer Button */}
            <Button
              variant="outline"
              className="w-full rounded-xl bg-slate-50/80 border-slate-200/80 text-sm font-semibold text-slate-800 hover:bg-slate-100 h-10"
            >
              View more
            </Button>
          </Card.Content>
        </Card>
    </>
  )
}
