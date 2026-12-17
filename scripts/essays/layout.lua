-- Pandoc filter: splits "Title: Subtitle" for the title page, and gives the
-- works cited their hanging indents.

local function split(inlines)
  local main, sub, found = pandoc.Inlines {}, pandoc.Inlines {}, false
  for _, el in ipairs(inlines) do
    if found then
      sub:insert(el)
    elseif el.t == 'Str' and el.text:sub(-1) == ':' then
      main:insert(pandoc.Str(el.text:sub(1, -2)))
      found = true
    else
      main:insert(el)
    end
  end
  if sub[1] and sub[1].t == 'Space' then sub:remove(1) end
  return main, sub
end

function Meta(meta)
  meta.plaintitle = pandoc.utils.stringify(meta.title)
  local main, sub = split(meta.title)
  meta.maintitle = pandoc.MetaInlines(main)
  if #sub > 0 then meta.subtitle = pandoc.MetaInlines(sub) end
  return meta
end

function Header(el)
  if el.identifier == 'works-cited' then
    return { el, pandoc.RawBlock('latex', '\\workscited') }
  end
end
