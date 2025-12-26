import streamlit as st
import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
import zipfile
import pdfplumber

# Load env
load_dotenv()
os.environ["GOOGLE_API_KEY"] = os.getenv("gemini")

st.set_page_config(page_title="Resume to Portfolio", page_icon="🤖")
st.title("Resume → Portfolio Website Generator")

uploaded_file = st.file_uploader("Upload Resume (PDF)", type="pdf")

if uploaded_file:
    resume_text = ""
    with pdfplumber.open(uploaded_file) as pdf:
        for page in pdf.pages:
            if page.extract_text():
                resume_text += page.extract_text() + "\n"

    if st.button("Generate Portfolio Website"):

        SYSTEM_PROMPT = """
You are an expert frontend web developer.

Create a COMPLETE, PROFESSIONAL portfolio website using HTML, CSS, and JavaScript
based on the resume content.

STRICT RULES:
- CSS MUST include body styling, layout, colors, fonts, navbar styling, sections, cards
- Website MUST look modern and professional
- DO NOT inline CSS into HTML
- DO NOT explain anything
- ONLY output code in this EXACT format:

--html--
(full HTML code linking ./style.css and ./script.js)
--html--

--css--
(full CSS code with visible styling)
--css--

--java script--
(optional JS for navbar or interactions)
--java script--
"""

        messages = [
            ("system", SYSTEM_PROMPT),
            ("user", resume_text)
        ]

        model = ChatGoogleGenerativeAI(model="gemini-2.5-flash")
        response = model.invoke(messages).content

        # Extract code safely
        html_code = response.split("--html--")[1].split("--html--")[0].strip()
        css_code = response.split("--css--")[1].split("--css--")[0].strip()
        js_code = response.split("--java script--")[1].split("--java script--")[0].strip()

        # Save files
        with open("index.html", "w", encoding="utf-8") as f:
            f.write(html_code)

        with open("style.css", "w", encoding="utf-8") as f:
            f.write(css_code)

        with open("script.js", "w", encoding="utf-8") as f:
            f.write(js_code)

        # Zip files
        with zipfile.ZipFile("portfolio_website.zip", "w") as zipf:
            zipf.write("index.html")
            zipf.write("style.css")
            zipf.write("script.js")

        st.success("Website generated successfully!")

        st.download_button(
            "Download Portfolio Website",
            data=open("portfolio_website.zip", "rb"),
            file_name="portfolio_website.zip"
        )
