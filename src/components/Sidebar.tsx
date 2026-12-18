import { Button, Card} from "@heroui/react";
import { Newspaper, Sparkles, Globe, Bookmark } from "lucide-react";

export default function Sidebar() {
  return (
    <>
      <Card className="w-full max-w-65  rounded-2xl border border-slate-100 bg-white shadow-sm sticky top-25">
      <Card.Content className="p-2.5 flex flex-col gap-1">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3.5 px-3.5 h-11 rounded-xl text-[15px] font-semibold bg-blue-50/90 text-blue-600 hover:bg-slate-50"
        >
          <Newspaper className="w-5 h-5 shrink-0 text-blue-600" strokeWidth={1.9} />
          Feed
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3.5 px-3.5 h-11 rounded-xl text-[15px] font-semibold  text-slate-800 hover:bg-blue-100/70"
        >
          <Sparkles className="w-5 h-5 shrink-0 text-slate-700" strokeWidth={1.9} />
          My Posts
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3.5 px-3.5 h-11 rounded-xl text-[15px] font-semibold text-slate-800 hover:bg-slate-50"
        >
          <Globe className="w-5 h-5 shrink-0 text-slate-700" strokeWidth={1.9} />
          Community
        </Button>

        <Button
          variant="ghost"
          className="w-full justify-start gap-3.5 px-3.5 h-11 rounded-xl text-[15px] font-semibold text-slate-800 hover:bg-slate-50"
        >
          <Bookmark className="w-5 h-5 shrink-0 text-slate-700" strokeWidth={1.9} />
          Saved
        </Button>
      </Card.Content>
    </Card>
    </>
  )
}
