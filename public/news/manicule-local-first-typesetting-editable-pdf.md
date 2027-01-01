# Manicule turns research papers into PDFs that retain their editable source

[Manicule](https://github.com/VNyMay/Manicule) is an open-source writing and typesetting studio for research papers, reports and worksheets. In its [1 January introduction](https://news.ycombinator.com/item?id=51145721), the developer describes an unusual PDF workflow: a document exported from the studio can be opened again with its editable source intact.

The aim is to combine the automatic typesetting of tools such as LaTeX with a page editor, so authors can focus on their writing rather than manually arranging figures, equations and citations. Manicule grew out of a markup language the developer used for two maths papers, before it acquired a visual editor.

## Writing and printing in the same view

The project comes with templates, more than 400 ready-made content blocks, citation management and tools for constructing equations, graphs and diagrams. The editor also maintains an evidence board and writing history. Export is available as PDF or Word, with separate image and PDF export for the evidence map.

There is a useful distinction from [Typst's PDF attachment feature](https://typst.app/docs/reference/pdf/attach/). Typst can package source materials or data with a printed document. Manicule is designed around reopening its own export in the editor, keeping the authored document available alongside its printed representation.

That approach changes how a PDF is shared. A recipient may need only the visible paper, so before distributing a file that retains editable content, check what the exported file contains beyond the printed pages.

The MIT-licensed project offers a [browser version](https://vnymay.github.io/Manicule/app/Website) and local builds for Windows, macOS and Linux. For a report with several equations and graphs, the source-preserving export is worth comparing with the usual workflow of maintaining a separate source document alongside the finished PDF.
