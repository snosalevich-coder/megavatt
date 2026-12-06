
import { useEffect } from 'react'

function usePageMeta(title, description, keywords) {
  useEffect(() => {
    document.title = title

    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    )

    if (!descriptionTag) {
      descriptionTag = document.createElement('meta')
      descriptionTag.name = 'description'
      document.head.appendChild(descriptionTag)
    }

    descriptionTag.content = description

    let keywordsTag = document.querySelector(
      'meta[name="keywords"]'
    )

    if (!keywordsTag) {
      keywordsTag = document.createElement('meta')
      keywordsTag.name = 'keywords'
      document.head.appendChild(keywordsTag)
    }

    keywordsTag.content = keywords
  }, [title, description, keywords])
}

export default usePageMeta
