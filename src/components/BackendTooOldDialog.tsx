import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { BackendTooOldError } from "@/lib/backend"
import { getReleaseUrl } from "@/lib/server-version"
import type { ServerVersionResult } from "@/lib/types"

interface BackendTooOldDialogProps {
  error: BackendTooOldError
}

export function BackendTooOldDialog({ error }: BackendTooOldDialogProps) {
  const { t } = useTranslation()
  const releaseUrl = getReleaseUrl(
    error.releaseUrl
      ? ({ url: error.releaseUrl } as ServerVersionResult)
      : null
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 p-4 backdrop-blur-[4px]">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="backend-too-old-title"
        aria-describedby="backend-too-old-body"
        className="bg-background w-full max-w-md rounded-lg border p-6 shadow-lg"
      >
        <h2 id="backend-too-old-title" className="text-lg font-semibold">
          {t("login.backendTooOldTitle")}
        </h2>
        <p id="backend-too-old-body" className="text-muted-foreground mt-2 text-sm">
          {t("login.backendTooOldBody")}
        </p>
        {!error.missingVersion && error.current ? (
          <p className="text-muted-foreground mt-2 text-xs">
            {t("login.backendTooOldCurrent", { version: error.current })}
          </p>
        ) : null}
        <div className="mt-6 flex justify-end">
          <Button asChild>
            <a href={releaseUrl} target="_blank" rel="noreferrer">
              {t("login.backendTooOldRelease")}
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
