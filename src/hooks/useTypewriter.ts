import { useState, useEffect, useCallback } from 'react'

export const useTypewriter = (
  texts: string[],
  typingSpeed: number = 100,
  delayBetweenTexts: number = 2000
) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isTyping, setIsTyping] = useState(true)

  const type = useCallback(() => {
    const currentWord = texts[currentIndex % texts.length]

    if (!isDeleting && currentText === currentWord) {
      setTimeout(() => setIsDeleting(true), delayBetweenTexts)
      setIsTyping(false)
      return
    }

    if (isDeleting && currentText === '') {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % texts.length)
      setIsTyping(true)
      return
    }

    const timeout = setTimeout(() => {
      setCurrentText((prev) =>
        isDeleting
          ? prev.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      )
    }, isDeleting ? typingSpeed / 2 : typingSpeed)

    return timeout
  }, [currentIndex, currentText, isDeleting, texts, typingSpeed, delayBetweenTexts])

  useEffect(() => {
    const timeout = type()
    return () => {
      if (timeout) clearTimeout(timeout)
    }
  }, [type])

  return { text: currentText, isTyping }
}