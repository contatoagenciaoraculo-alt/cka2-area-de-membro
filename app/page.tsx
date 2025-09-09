"use client"

import React from "react"

import { useState, useEffect, useRef } from "react"
import { Search, X, Download, Sparkles, Heart, Play, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"

const COVERS = {
  "Método para lucrar no crochê + 30 modelos fáceis de vender": "https://i.imgur.com/XLN8poK.png",
  "9 peças 5 looks Infantil": "https://i.imgur.com/GzmXFpM.png",
  "5 modelos de tapetes infantis fáceis de fazer": "https://i.imgur.com/0dSykbM.png",
  "500 Gráficos e Receitas de Crochê": "https://i.imgur.com/TMHjo5S.png",
  "Amigurumi Fazendinha - Passo a passo": "https://i.imgur.com/VY1BFZs.png",
  "6 Modelos de bolsa tendência": "https://i.imgur.com/q68N3sB.png",
  "Entenda sobre os Fios de Crochê": "https://i.imgur.com/DUxewzr.png",
  "Curso Crochê para iniciantes": "https://i.imgur.com/BSB2hzI.png",
}

function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove diacritics
    .replace(/[^\w\s]/g, "") // Remove special characters
    .replace(/\s+/g, " ")
    .trim()
}

function getCoverUrl(moduleTitle: string): string | null {
  const normalizedModuleTitle = normalizeTitle(moduleTitle)

  for (const [coverTitle, coverUrl] of Object.entries(COVERS)) {
    if (normalizeTitle(coverTitle) === normalizedModuleTitle) {
      return coverUrl
    }
  }

  return null
}

const MODULES = [
  {
    type: "pdf",
    title: "Metodo para lucrar no crochê + 30 modelos faceis de vender",
    preview_url: "https://drive.google.com/file/d/1QYk3iUXFozbzV06jNDKyZL610gCOZRXO/view?usp=sharing",
  },
  {
    type: "pdf",
    title: "9 peças 5 looks Infantil",
    preview_url: "https://drive.google.com/file/d/1h2Is-9rmRtUpRio2AKDYgWYwWsgAkjMm/view?usp=sharing",
  },
  {
    type: "pdf",
    title: "5 modelos de tapetes infantis faceis de fazer",
    preview_url: "https://drive.google.com/file/d/1owyW3_3DpFeYqj_qg-Pff_tdiGbs_5tF/view?usp=sharing",
  },
  {
    type: "pdf",
    title: "500 Gráficos e Receitas de Crochê",
    preview_url: "https://drive.google.com/file/d/1prJVR9qVvWJTBOuFJqBmpWH_VcoI0yqC/view?usp=sharing",
  },
  {
    type: "pdf",
    title: "Amigurumi Fazendinha - Passo a passo",
    preview_url: "https://drive.google.com/file/d/1_x_943tcrVWDsalcliAor-hSb8zU0DN6/view?usp=sharing",
  },
  {
    type: "pdf",
    title: "6 Modelos de bolsa tendência",
    preview_url: "https://drive.google.com/file/d/1rDRnmuNTnUyetthXoN2n1Qi_HvzKtv8c/view?usp=sharing",
  },
  {
    type: "pdf",
    title: "Entenda sobre os Fios de Crochê",
    preview_url: "https://drive.google.com/file/d/1SdDi5zwMtuvAixd447_QTTTqrLYgMngv/view?usp=sharing",
  },
  {
    type: "video",
    title: "Curso Crochê para iniciantes",
    lessons: [
      {
        title: "Aula 1: Correntinhas de Crochê Passo a Passo para Iniciantes",
        youtube_url: "https://youtu.be/32wEsShdb28?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 2: Ponto Baixo Crochê Passo a Passo para Iniciantes",
        youtube_url: "https://youtu.be/FUK3veZsmkE?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 3: Ponto Alto Crochê Passo a Passo Iniciantes",
        youtube_url: "https://youtu.be/P-KzUwcijAM?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 4: Círculo Mágico para iniciantes passo a passo",
        youtube_url: "https://youtu.be/VSiwOOHzvlY?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 5: Aparador de Copos Crochê para Iniciantes passo a passo",
        youtube_url: "https://youtu.be/0q7dwlPHgWg?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 6: Ponto Picô Para Iniciantes",
        youtube_url: "https://youtu.be/-mPyQOjtDuo?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 7: Como Fazer Aumentos e Diminuições no crochê para iniciantes",
        youtube_url: "https://youtu.be/jq6rHFokZxI?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 8: Como Fazer Acabamento e Arremate no Crochê",
        youtube_url: "https://youtu.be/iBR0WGnW-2Y?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
      {
        title: "Aula 9: Círculo Amigurumi Perfeito Dica de Ouro",
        youtube_url: "https://youtu.be/agCslt1wYtE?list=PLSYbHPNAx1nuG9JMjWk6BIAG8hR9tMc3s",
      },
    ],
  },
]

interface DriveUrls {
  preview: string
  download: string
}

interface VideoUrls {
  embed: string
}

function extractVideoIdAndGenerateUrls(youtubeUrl: string): VideoUrls | null {
  if (!youtubeUrl.includes("youtube.com") && !youtubeUrl.includes("youtu.be")) {
    return null
  }

  let videoId = ""

  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/,
  ]

  for (const pattern of patterns) {
    const match = youtubeUrl.match(pattern)
    if (match) {
      videoId = match[1]
      break
    }
  }

  if (!/^[A-Za-z0-9_-]{6,}$/.test(videoId)) {
    return null
  }

  return {
    embed: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`,
  }
}

function extractFileIdAndGenerateUrls(previewUrl: string): DriveUrls | null {
  if (!previewUrl.includes("drive.google.com") && !previewUrl.includes("docs.google.com")) {
    return null
  }

  const fileIdMatch = previewUrl.match(/\/file\/d\/([A-Za-z0-9_-]{20,})\//)
  if (!fileIdMatch) return null

  const fileId = fileIdMatch[1]

  if (!/^[A-Za-z0-9_-]{20,}$/.test(fileId)) {
    return null
  }

  return {
    preview: `https://drive.google.com/file/d/${fileId}/preview`,
    download: `https://drive.google.com/uc?export=download&id=${fileId}`,
  }
}

function escapeHtml(text: string): string {
  const div = document.createElement("div")
  div.textContent = text
  return div.innerHTML
}

export default function CrocheKidsAcademy() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedModule, setSelectedModule] = useState<
    | {
        type: "pdf"
        title: string
        urls: DriveUrls
      }
    | {
        type: "video"
        title: string
        lessons: Array<{ title: string; youtube_url: string }>
        currentLessonIndex: number
      }
    | null
  >(null)
  const [lastOpenedModule, setLastOpenedModule] = useState<string | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({})
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem("croche-last-module")
    if (saved) {
      setLastOpenedModule(saved)
    }
  }, [])

  const filteredModules = MODULES.filter((module) => {
    const titleMatch = normalizeTitle(module.title).includes(normalizeTitle(searchTerm))
    if (module.type === "video") {
      const lessonMatch = module.lessons.some((lesson) =>
        normalizeTitle(lesson.title).includes(normalizeTitle(searchTerm)),
      )
      return titleMatch || lessonMatch
    }
    return titleMatch
  })

  const openModal = (module: (typeof MODULES)[0]) => {
    if (module.type === "pdf") {
      const urls = extractFileIdAndGenerateUrls(module.preview_url)
      if (!urls) return

      setSelectedModule({ type: "pdf", title: module.title, urls })
    } else if (module.type === "video") {
      setSelectedModule({
        type: "video",
        title: module.title,
        lessons: module.lessons,
        currentLessonIndex: 0,
      })
    }

    setLastOpenedModule(module.title)
    localStorage.setItem("croche-last-module", module.title)

    document.body.style.overflow = "hidden"
    document.body.style.position = "fixed"
    document.body.style.width = "100%"
    document.body.style.top = `-${window.scrollY}px`
  }

  const closeModal = () => {
    if (selectedModule?.type === "video" && iframeRef.current) {
      iframeRef.current.src = "about:blank"
    }

    const scrollY = document.body.style.top
    document.body.style.position = ""
    document.body.style.top = ""
    document.body.style.width = ""
    document.body.style.overflow = ""
    if (scrollY) {
      window.scrollTo(0, Number.parseInt(scrollY || "0") * -1)
    }

    setSelectedModule(null)

    if (selectedModule && cardRefs.current[selectedModule.title]) {
      cardRefs.current[selectedModule.title]?.focus()
    }
  }

  const goToPreviousLesson = () => {
    if (selectedModule?.type === "video" && selectedModule.currentLessonIndex > 0) {
      setSelectedModule({
        ...selectedModule,
        currentLessonIndex: selectedModule.currentLessonIndex - 1,
      })
    }
  }

  const goToNextLesson = () => {
    if (selectedModule?.type === "video" && selectedModule.currentLessonIndex < selectedModule.lessons.length - 1) {
      setSelectedModule({
        ...selectedModule,
        currentLessonIndex: selectedModule.currentLessonIndex + 1,
      })
    }
  }

  const goToLesson = (index: number) => {
    if (selectedModule?.type === "video") {
      setSelectedModule({
        ...selectedModule,
        currentLessonIndex: index,
      })
    }
  }

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedModule) {
        closeModal()
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [selectedModule])

  useEffect(() => {
    if (selectedModule && modalRef.current) {
      modalRef.current.focus()
    }
  }, [selectedModule])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card/50 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-8 h-8 bg-gradient-to-br from-pink-300 to-pink-400 rounded-full opacity-20 animate-pulse" />
        <div className="absolute top-40 right-20 w-6 h-6 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-25" />
        <div className="absolute top-60 left-1/4 w-10 h-10 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full opacity-15 animate-pulse delay-1000" />
        <div className="absolute bottom-40 right-10 w-7 h-7 bg-gradient-to-br from-green-300 to-green-400 rounded-full opacity-20" />
        <div className="absolute bottom-20 left-20 w-9 h-9 bg-gradient-to-br from-purple-300 to-purple-400 rounded-full opacity-18 animate-pulse delay-2000" />

        <div className="absolute top-32 right-1/3 w-1 h-16 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full opacity-10 rotate-45" />
        <div className="absolute bottom-32 left-1/3 w-1 h-12 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full opacity-15 -rotate-12" />

        <svg className="absolute top-1/4 left-1/2 w-32 h-32 opacity-5" viewBox="0 0 100 100">
          <path
            d="M10,50 Q30,10 50,50 T90,50"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-primary"
          />
          <path
            d="M20,30 Q40,70 60,30 T100,30"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            className="text-secondary"
          />
        </svg>

        <svg className="absolute bottom-1/4 right-1/4 w-24 h-24 opacity-8" viewBox="0 0 100 100">
          <path
            d="M0,20 Q25,60 50,20 T100,20"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-accent"
          />
          <path
            d="M10,70 Q35,30 60,70 T110,70"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            className="text-primary"
          />
        </svg>

        <div className="absolute top-1/3 right-1/4 text-pink-300 opacity-20 animate-bounce">
          <Heart className="w-4 h-4 fill-current" />
        </div>
        <div className="absolute bottom-1/3 left-1/4 text-yellow-300 opacity-25 animate-pulse">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="absolute top-2/3 right-1/3 text-purple-300 opacity-15 animate-bounce delay-500">
          <Heart className="w-3 h-3 fill-current" />
        </div>

        <div className="absolute inset-0 opacity-5">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(var(--primary), 0.1) 1px, transparent 1px),
              radial-gradient(circle at 75% 75%, rgba(var(--secondary), 0.1) 1px, transparent 1px)
            `,
              backgroundSize: "40px 40px",
            }}
          />
        </div>
      </div>

      <header className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-sm border border-primary/20">
                <span className="text-xl text-gray-800">🧶</span>
              </div>
              <div>
                <h1
                  className="text-xl sm:text-2xl font-bold text-foreground bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                  style={{ fontSize: "clamp(1.25rem, 4vw, 1.5rem)" }}
                >
                  Crochê Kids Academy
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground">Aprenda crochê de forma divertida!</p>
              </div>
            </div>
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Buscar módulos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-card border-border focus:ring-primary/30 focus:border-primary h-10 sm:h-auto"
                aria-label="Buscar módulos"
                style={{ touchAction: "manipulation" }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-28 sm:pt-32 pb-8 relative z-10">
        <div className="container mx-auto px-4">
          {!lastOpenedModule && (
            <section className="mb-8 sm:mb-12 text-center">
              <div className="max-w-2xl mx-auto">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center gap-2 bg-primary/10 px-3 sm:px-4 py-2 rounded-full">
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    <span className="text-primary font-medium text-sm sm:text-base">Bem-vindo à Academia!</span>
                  </div>
                </div>
                <h2
                  className="font-bold text-foreground mb-4 text-balance"
                  style={{ fontSize: "clamp(1.5rem, 5vw, 3rem)", lineHeight: "1.2" }}
                >
                  Descubra o mundo mágico do crochê
                </h2>
                <p
                  className="text-muted-foreground leading-relaxed"
                  style={{ fontSize: "clamp(0.875rem, 3vw, 1.125rem)" }}
                >
                  Explore nossa coleção de módulos especialmente criados para ensinar crochê de forma divertida e
                  educativa. Cada módulo foi cuidadosamente preparado para você aprender no seu próprio ritmo.
                </p>
              </div>
            </section>
          )}

          {lastOpenedModule && (
            <section className="mb-6 sm:mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <h2 className="text-lg sm:text-xl font-semibold text-foreground">Continuar vendo</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">
                {MODULES.filter((module) => module.title === lastOpenedModule).map((module) => (
                  <ModuleCard
                    key={`continue-${module.title}`}
                    module={module}
                    onOpen={openModal}
                    ref={(el) => (cardRefs.current[module.title] = el)}
                  />
                ))}
              </div>
            </section>
          )}

          <section>
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
              <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                {searchTerm ? `Resultados para "${searchTerm}"` : "Todos os Módulos"}
              </h2>
            </div>

            {filteredModules.length === 0 ? (
              <div className="text-center py-12 sm:py-16">
                <div className="text-4xl sm:text-6xl mb-4">🔍</div>
                <p className="text-muted-foreground text-base sm:text-lg">
                  Nenhum módulo encontrado para "{searchTerm}"
                </p>
                <p className="text-muted-foreground text-sm sm:text-base">Tente buscar por outros termos!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6">
                {filteredModules.map((module) => (
                  <ModuleCard
                    key={module.title}
                    module={module}
                    onOpen={openModal}
                    ref={(el) => (cardRefs.current[module.title] = el)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {selectedModule && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4"
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="bg-background rounded-lg sm:rounded-xl w-full h-full sm:h-auto sm:max-w-6xl sm:max-h-[90vh] flex flex-col shadow-2xl border border-border overflow-hidden"
            tabIndex={-1}
          >
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border bg-card/50 shrink-0">
              <h3
                id="modal-title"
                className="text-base sm:text-lg font-semibold text-foreground text-balance pr-2"
                style={{ fontSize: "clamp(0.875rem, 3vw, 1.125rem)" }}
              >
                {escapeHtml(selectedModule.title)}
                {selectedModule.type === "video" && (
                  <span className="block text-xs sm:text-sm font-normal text-muted-foreground mt-1">
                    {selectedModule.lessons[selectedModule.currentLessonIndex].title}
                  </span>
                )}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                {selectedModule.type === "pdf" && (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => window.open(selectedModule.urls.download, "_self")}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground min-h-[44px] min-w-[44px] touch-manipulation"
                    style={{ touchAction: "manipulation" }}
                  >
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Baixar</span>
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeModal}
                  aria-label="Fechar modal"
                  className="min-h-[44px] min-w-[44px] touch-manipulation"
                  style={{ touchAction: "manipulation" }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
              <div className="flex-1 p-3 sm:p-6 overflow-y-auto">
                {selectedModule.type === "pdf" ? (
                  <div className="w-full" style={{ aspectRatio: "16/9", minHeight: "min(78svh, 78vh)" }}>
                    <iframe
                      src={selectedModule.urls.preview}
                      className="w-full h-full border border-border rounded-lg shadow-inner"
                      allow="fullscreen"
                      title={`Preview: ${selectedModule.title}`}
                    />
                  </div>
                ) : (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="w-full" style={{ aspectRatio: "16/9" }}>
                      <iframe
                        ref={iframeRef}
                        src={
                          extractVideoIdAndGenerateUrls(
                            selectedModule.lessons[selectedModule.currentLessonIndex].youtube_url,
                          )?.embed
                        }
                        className="w-full h-full border border-border rounded-lg shadow-inner"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        title={selectedModule.lessons[selectedModule.currentLessonIndex].title}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={goToPreviousLesson}
                        disabled={selectedModule.currentLessonIndex === 0}
                        className="flex items-center gap-2 bg-transparent min-h-[44px] touch-manipulation"
                        style={{ touchAction: "manipulation" }}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span className="hidden sm:inline">Anterior</span>
                      </Button>

                      <span className="text-xs sm:text-sm text-muted-foreground px-2">
                        {selectedModule.currentLessonIndex + 1} de {selectedModule.lessons.length}
                      </span>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={goToNextLesson}
                        disabled={selectedModule.currentLessonIndex === selectedModule.lessons.length - 1}
                        className="flex items-center gap-2 bg-transparent min-h-[44px] touch-manipulation"
                        style={{ touchAction: "manipulation" }}
                      >
                        <span className="hidden sm:inline">Próxima</span>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {selectedModule.type === "video" && (
                <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-border bg-card/30 p-3 sm:p-4 max-h-[40vh] lg:max-h-none overflow-y-auto">
                  <h4 className="font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2 text-sm sm:text-base">
                    <Play className="h-4 w-4" />
                    Aulas ({selectedModule.lessons.length})
                  </h4>
                  <div className="space-y-2">
                    {selectedModule.lessons.map((lesson, index) => (
                      <button
                        key={index}
                        onClick={() => goToLesson(index)}
                        className={`w-full text-left p-3 rounded-lg transition-colors text-xs sm:text-sm min-h-[44px] touch-manipulation ${
                          index === selectedModule.currentLessonIndex
                            ? "bg-primary text-primary-foreground"
                            : "bg-card hover:bg-card/80 text-card-foreground hover:text-foreground active:bg-card/60"
                        }`}
                        style={{ touchAction: "manipulation" }}
                      >
                        <div className="flex items-start gap-2">
                          <span className="text-xs font-medium mt-0.5 opacity-70 shrink-0">{index + 1}</span>
                          <span className="line-clamp-2 leading-relaxed">{lesson.title}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

interface ModuleCardProps {
  module: (typeof MODULES)[0]
  onOpen: (module: (typeof MODULES)[0]) => void
}

const ModuleCard = React.forwardRef<HTMLButtonElement, ModuleCardProps>(({ module, onOpen }, ref) => {
  const coverUrl = getCoverUrl(module.title)

  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-xl active:shadow-lg bg-card border-border/50 hover:border-primary/30 overflow-hidden">
      <button
        ref={ref}
        onClick={() => onOpen(module)}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 rounded-lg min-h-[44px] touch-manipulation"
        aria-label={`Abrir módulo: ${module.title}`}
        role="button"
        tabIndex={0}
        style={{ touchAction: "manipulation" }}
      >
        <CardContent className="p-0">
          <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
            {coverUrl ? (
              <img
                src={coverUrl || "/placeholder.svg"}
                alt={module.title}
                className="w-full h-full object-cover group-hover:scale-105 group-active:scale-100 transition-transform duration-300"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 group-active:from-primary/15 group-active:to-secondary/15 transition-all duration-300" />
                <div className="text-3xl sm:text-5xl relative z-10 group-hover:scale-110 group-active:scale-105 transition-transform duration-300">
                  {module.type === "video" ? "🎥" : "🧶"}
                </div>
              </div>
            )}

            <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground px-2 py-1 rounded-full text-xs font-medium pointer-events-none shadow-sm">
              {module.type === "video" ? "VÍDEO" : "PDF"}
            </div>
            {module.type === "video" && (
              <div className="absolute bottom-2 left-2 bg-black/80 text-white px-2 py-1 rounded text-xs pointer-events-none shadow-sm">
                {module.lessons.length} aulas
              </div>
            )}
          </div>

          <div className="p-3 sm:p-4 bg-card">
            <h3
              className="font-medium text-card-foreground line-clamp-2 text-balance leading-relaxed group-hover:text-primary group-active:text-primary/80 transition-colors duration-200"
              style={{ fontSize: "clamp(0.75rem, 2.5vw, 0.875rem)" }}
            >
              {module.title}
            </h3>
          </div>
        </CardContent>
      </button>
    </Card>
  )
})

ModuleCard.displayName = "ModuleCard"
