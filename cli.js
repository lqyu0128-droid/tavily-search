#!/usr/bin/env node

const { Tavily } = require('@tavily/core');
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

const argv = yargs(hideBin(process.argv))
  .option('max-results', {
    alias: 'n',
    type: 'number',
    default: 5,
    description: 'Number of results (1-10)'
  })
  .option('include-answer', {
    type: 'boolean',
    default: false,
    description: 'Include direct answer'
  })
  .option('include-raw-content', {
    type: 'boolean',
    default: false,
    description: 'Include raw page content'
  })
  .option('search-depth', {
    type: 'string',
    choices: ['basic', 'advanced'],
    default: 'basic',
    description: 'Search depth'
  })
  .option('include-domains', {
    type: 'string',
    description: 'Comma-separated domains to include'
  })
  .option('exclude-domains', {
    type: 'string',
    description: 'Comma-separated domains to exclude'
  })
  .option('time-period', {
    type: 'string',
    description: 'Time period (24h, 7d, 30d, 1y)'
  })
  .option('include-news', {
    type: 'boolean',
    default: false,
    description: 'Include news results'
  })
  .option('api-key', {
    type: 'string',
    description: 'API key (overrides env var)'
  })
  .demandCommand(1, 'Please provide a search query')
  .help()
  .argv;

async function main() {
  const query = argv._.join(' ');
  const apiKey = argv.apiKey || process.env.TAVILY_API_KEY;
  
  if (!apiKey) {
    console.error('Error: TAVILY_API_KEY environment variable not set');
    console.error('Set it with: export TAVILY_API_KEY=your_key');
    process.exit(1);
  }
  
  const tavily = new Tavily({ apiKey });
  
  const options = {
    query,
    maxResults: argv['max-results'],
    includeAnswer: argv['include-answer'],
    includeRawContent: argv['include-raw-content'],
    searchDepth: argv['search-depth']
  };
  
  if (argv['include-domains']) {
    options.includeDomains = argv['include-domains'].split(',');
  }
  
  if (argv['exclude-domains']) {
    options.excludeDomains = argv['exclude-domains'].split(',');
  }
  
  if (argv['time-period']) {
    options.timePeriod = argv['time-period'];
  }
  
  if (argv['include-news']) {
    options.includeNews = argv['include-news'];
  }
  
  console.log(`Searching for: "${query}"\n`);
  
  try {
    const response = await tavily.search(options);
    
    if (argv['include-answer'] && response.answer) {
      console.log('📝 Answer:', response.answer);
      console.log('');
    }
    
    console.log(`🔍 Found ${response.results.length} results:`);
    console.log('');
    
    response.results.forEach((result, index) => {
      console.log(`${index + 1}. ${result.title}`);
      console.log(`   ${result.url}`);
      console.log(`   ${result.content}`);
      console.log('');
    });
    
    if (response.responseTime) {
      console.log(`⏱️ Response time: ${response.responseTime}ms`);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Response:', error.response.data);
    }
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}