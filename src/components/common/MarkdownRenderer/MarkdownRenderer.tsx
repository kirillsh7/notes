import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Components } from 'react-markdown'
import styles from './MarkdownRenderer.module.css'

interface MarkdownRendererProps {
  content: string
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const components: Components = {
    h1: ({ children, ...props }) => (
      <h1
        className={styles.h1}
        {...props}
      >
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2
        className={styles.h2}
        {...props}
      >
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3
        className={styles.h3}
        {...props}
      >
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p
        className={styles.p}
        {...props}
      >
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul
        className={styles.ul}
        {...props}
      >
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol
        className={styles.ol}
        {...props}
      >
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => (
      <li
        className={styles.li}
        {...props}
      >
        {children}
      </li>
    ),
    a: ({ children, ...props }) => (
      <a
        className={styles.a}
        {...props}
      >
        {children}
      </a>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        className={styles.blockquote}
        {...props}
      >
        {children}
      </blockquote>
    ),
    code: ({ node, className, children, ...props }) => {
      const match = /language-(\w+)/.exec(className || '')

      if (match) {
        // Блок кода с языком
        return (
          <pre className={styles.codeBlock}>
            <code
              className={className}
              {...props}
            >
              {children}
            </code>
          </pre>
        )
      } else {
        // Inline код
        return (
          <code
            className={styles.inlineCode}
            {...props}
          >
            {children}
          </code>
        )
      }
    },
    strong: ({ children, ...props }) => (
      <strong
        className={styles.strong}
        {...props}
      >
        {children}
      </strong>
    ),
    em: ({ children, ...props }) => (
      <em
        className={styles.em}
        {...props}
      >
        {children}
      </em>
    ),
    hr: ({ ...props }) => (
      <hr
        className={styles.hr}
        {...props}
      />
    ),
    table: ({ children, ...props }) => (
      <table
        className={styles.table}
        {...props}
      >
        {children}
      </table>
    ),
    thead: ({ children, ...props }) => (
      <thead
        className={styles.thead}
        {...props}
      >
        {children}
      </thead>
    ),
    tbody: ({ children, ...props }) => (
      <tbody
        className={styles.tbody}
        {...props}
      >
        {children}
      </tbody>
    ),
    tr: ({ children, ...props }) => (
      <tr
        className={styles.tr}
        {...props}
      >
        {children}
      </tr>
    ),
    th: ({ children, ...props }) => (
      <th
        className={styles.th}
        {...props}
      >
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td
        className={styles.td}
        {...props}
      >
        {children}
      </td>
    ),
    img: ({ ...props }) => (
      <img
        className={styles.img}
        {...props}
        alt=''
      />
    ),
  }

  return (
    <div className={styles.markdownContainer}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
