/**
 * Central registry of molpath.tools applications.
 *
 * To add a new tool, append an entry here. The homepage and any
 * future listing pages derive from this file — single source of truth.
 */

export interface Tool {
  /** URL-safe slug used for anchors and CSS classes */
  slug: string;
  /** Display name */
  name: string;
  /** One-line tagline shown on the card */
  tagline: string;
  /** Longer clinical/technical description (2–3 sentences) */
  description: string;
  /** Live tool URL (external web app) */
  url?: string;
  /** Internal page path (e.g. '/tissue-classifier') for non-web tools */
  page?: string;
  /** GitHub repository URL (omit if not public yet) */
  github?: string;
  /** Published manuscript DOI or URL (omit if not published yet) */
  manuscript?: string;
  /** Short domain/category label shown as a pill */
  category: string;
  /** Tool type */
  kind: 'web' | 'cli' | 'both';
}

export const tools: Tool[] = [
  {
    slug: 'tumor-likelihood',
    name: 'BETO',
    tagline: 'Bayesian Estimation of Tissue-of-Origin',
    description:
      'Submit positive mutations, copy-number alterations, or structural-variant anchors to rank 23 broad tumor classes using a Bayesian multinomial model trained on 70,675 AACR GENIE patients. Includes interactive tumor-type and 278-gene enrichment profile browsers.',
    url: 'https://tumor-likelihood.molpath.tools/',
    github: 'https://github.com/viktorlj/tumor-likelihood-tool',
    category: 'Cancer genomics',
    kind: 'web',
  },
  {
    slug: 'tissue-classifier',
    name: 'TOPO',
    tagline: 'Tissue-of-Origin for Pathology & Oncology',
    description:
      'Single-sample tissue-of-origin inference from targeted panel sequencing using a calibrated 40-network ensemble (2× RealMLP + 2× TabM) trained on AACR GENIE v20. Classifies 22 tumor types with 86.5% Top-1 accuracy (96.0% Top-3; 96.2% at ≥73% high confidence) and generates per-sample SHAP PDF reports.',
    page: '/tissue-classifier',
    github: 'https://github.com/viktorlj/tissue-classifier',
    category: 'Cancer genomics',
    kind: 'cli',
  },
  {
    slug: 'ec-molsubtype',
    name: 'EC Molecular Subtyping',
    tagline: 'WHO 2020 endometrial cancer classification',
    description:
      'Upload a MAF file to classify endometrial carcinomas into POLEmut, MMRd, p53abn, or NSMP. Integrates sequencing data with optional IHC results per WHO 2020 criteria and Swedish national guidelines.',
    url: 'https://ec-molsubtype.molpath.tools/',
    github: 'https://github.com/viktorlj/ec-molsubtype',
    category: 'Gynecologic pathology',
    kind: 'both',
  },
  {
    slug: 'max-overtime',
    name: 'Max Overtime',
    tagline: 'Compare NGS variant data between two timepoints',
    description:
      'Visualize and compare next-generation sequencing results across two timepoints — for instance baseline vs. relapse — to track clonal evolution and emerging resistance mutations.',
    url: 'https://max-overtime.molpath.tools/',
    github: 'https://github.com/viktorlj/max-overtime',
    category: 'NGS analysis',
    kind: 'web',
  },
  {
    slug: 'alascca-classify',
    name: 'ALASCCA-classify',
    tagline: 'PI3K pathway classification for CRC aspirin eligibility',
    description:
      'Classify PI3K pathway alterations in colorectal cancer to determine eligibility for adjuvant aspirin therapy per the ALASCCA trial (Martling et al., NEJM 2025). Covers Group A (PIK3CA hotspots) and Group B (PIK3CA, PIK3R1, PTEN) alterations.',
    url: 'https://alascca-classify.molpath.tools/',
    github: 'https://github.com/viktorlj/alascca-classify',
    category: 'Colorectal cancer',
    kind: 'both',
  },
  {
    slug: 'two-hit',
    name: 'Two-Hit',
    tagline: 'Biallelic inactivation and mutation–amplification analysis',
    description:
      'Integrates MAF and SEG files to identify biallelic tumor suppressor inactivation (compound het, mutation + LOH, homozygous deletion) and oncogene mutation-with-amplification. Reports per-gene classifications with confidence levels using the OncoKB cancer gene list.',
    url: 'https://two-hit.molpath.tools/',
    github: 'https://github.com/viktorlj/two-hit',
    category: 'Cancer genomics',
    kind: 'both',
  },
  {
    slug: 'clonalkin',
    name: 'clonalkin',
    tagline: 'Test whether two tumours share a clonal origin',
    description:
      'Compare somatic variant calls (MAF/VCF, optional SEG) from two tumours of the same patient to decide whether they are clonally related — a metastasis or recurrence — or independent primaries. Weights each shared variant by its background frequency from AACR GENIE, excludes germline and CHIP confounders, down-weights recurrent hotspots, and reports a posterior probability with an honest power gate.',
    url: 'https://clonalkin.molpath.tools/',
    github: 'https://github.com/viktorlj/clonalkin',
    category: 'Cancer genomics',
    kind: 'both',
  },
  {
    slug: 'vcf2maf-py',
    name: 'vcf2maf-py',
    tagline: 'Pure-Python VCF-to-MAF converter',
    description:
      'Python reimplementation of the MSK vcf2maf tool. Converts VEP- or SnpEff-annotated VCFs to MAF v2.4 format with effect prioritization, multi-allelic splitting, and broad caller support. No Perl or C dependencies — install via pip.',
    github: 'https://github.com/viktorlj/vcf2maf-py',
    category: 'NGS utilities',
    kind: 'cli',
  },
];
